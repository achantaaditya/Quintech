import { createAdminClient } from '@/lib/supabase/admin';

// In-memory rate limiting map
interface RateLimitRecord {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitRecord>();

/**
 * In-memory sliding window rate limiter
 * @param identifier IP or user key
 * @param maxRequests Maximum allowed requests in window
 * @param windowMs Time window in milliseconds (default 15 minutes)
 */
export function checkRateLimit(
  identifier: string,
  maxRequests: number = 5,
  windowMs: number = 15 * 60 * 1000
): { allowed: boolean; remaining: number; resetInSeconds: number } {
  const now = Date.now();
  const record = rateLimitStore.get(identifier);

  // Periodic cleanup of expired records (prevent memory leaks)
  if (rateLimitStore.size > 10000) {
    for (const [key, val] of rateLimitStore.entries()) {
      if (val.resetAt < now) {
        rateLimitStore.delete(key);
      }
    }
  }

  if (!record || record.resetAt < now) {
    rateLimitStore.set(identifier, {
      count: 1,
      resetAt: now + windowMs,
    });
    return {
      allowed: true,
      remaining: maxRequests - 1,
      resetInSeconds: Math.ceil(windowMs / 1000),
    };
  }

  if (record.count >= maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      resetInSeconds: Math.ceil((record.resetAt - now) / 1000),
    };
  }

  record.count += 1;
  return {
    allowed: true,
    remaining: maxRequests - record.count,
    resetInSeconds: Math.ceil((record.resetAt - now) / 1000),
  };
}

/**
 * Log login attempts to the database (never logs passwords or tokens)
 */
export async function logLoginActivity({
  userId,
  email,
  status,
  method = 'password',
  userAgent,
  ipAddress,
}: {
  userId?: string | null;
  email?: string | null;
  status: 'success' | 'failed';
  method?: string;
  userAgent?: string | null;
  ipAddress?: string | null;
}) {
  try {
    const supabase = createAdminClient();
    await supabase.from('login_activity').insert({
      user_id: userId || null,
      email: email ? email.toLowerCase().trim() : null,
      login_status: status,
      authentication_method: method,
      user_agent: userAgent ? userAgent.substring(0, 255) : null,
      ip_address: ipAddress || null,
    });
  } catch (error) {
    // Non-blocking: fail gracefully if Supabase is unconfigured or table pending
    console.warn('Could not record login activity:', error);
  }
}

/**
 * Log administrative actions to the audit log (never logs credentials or tokens)
 */
export async function logAuditEvent({
  actorUserId,
  action,
  resourceType,
  resourceId,
  metadata = {},
}: {
  actorUserId?: string | null;
  action: string;
  resourceType: string;
  resourceId?: string | null;
  metadata?: Record<string, unknown>;
}) {
  try {
    const supabase = createAdminClient();
    
    // Sanitize metadata to guarantee no sensitive keys are ever logged
    const sanitizedMetadata: Record<string, unknown> = {};
    const forbiddenKeys = ['password', 'token', 'secret', 'key', 'credential', 'auth'];
    
    for (const [k, v] of Object.entries(metadata)) {
      if (!forbiddenKeys.some((f) => k.toLowerCase().includes(f))) {
        sanitizedMetadata[k] = v;
      }
    }

    await supabase.from('audit_logs').insert({
      actor_user_id: actorUserId || null,
      action,
      resource_type: resourceType,
      resource_id: resourceId || null,
      metadata: sanitizedMetadata,
    });
  } catch (error) {
    console.warn('Could not record audit log:', error);
  }
}

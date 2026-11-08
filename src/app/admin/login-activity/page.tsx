'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Activity, RefreshCw } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { LoginActivity } from '@/types';

export default function AdminLoginActivityPage() {
  const [activities, setActivities] = useState<LoginActivity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchActivities();
  }, []);

  async function fetchActivities() {
    setLoading(true);
    try {
      const { createClient } = await import('@/lib/supabase/client');
      const supabase = createClient();
      const { data, error } = await supabase
        .from('login_activity')
        .select('*')
        .order('login_time', { ascending: false })
        .limit(50);

      if (!error && data) {
        setActivities(data as LoginActivity[]);
      }
    } catch {
      // Fallback
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 bg-slate-900/60 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/admin"
              className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-white flex items-center gap-2">
                <Activity className="h-5 w-5 text-cyan-400" />
                Login Activity &amp; Brute Force Monitoring
              </h1>
              <p className="text-xs text-slate-400">Track authentication successes, failed attempts, and client fingerprints</p>
            </div>
          </div>
          <Button size="sm" variant="outline" onClick={fetchActivities} leftIcon={<RefreshCw className="h-3.5 w-3.5" />}>
            Refresh
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <Card variant="glass" className="overflow-hidden p-0 border border-slate-800">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-900/90 text-xs text-slate-400 uppercase tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-6 py-3.5">Timestamp</th>
                  <th className="px-6 py-3.5">Email / Account</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5">Method</th>
                  <th className="px-6 py-3.5">IP Address</th>
                  <th className="px-6 py-3.5">Client User Agent</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-slate-500">
                      Loading authentication logs...
                    </td>
                  </tr>
                ) : activities.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-slate-500">
                      No login activity recorded yet.
                    </td>
                  </tr>
                ) : (
                  activities.map((act) => (
                    <tr key={act.id} className="hover:bg-slate-900/40 transition-colors text-xs">
                      <td className="px-6 py-4 font-mono text-slate-400">
                        {act.login_time ? new Date(act.login_time).toLocaleString() : '—'}
                      </td>
                      <td className="px-6 py-4 font-medium text-white">{act.email || '—'}</td>
                      <td className="px-6 py-4">
                        {act.login_status === 'success' ? (
                          <Badge variant="success">Success</Badge>
                        ) : (
                          <Badge variant="error">Failed Attempt</Badge>
                        )}
                      </td>
                      <td className="px-6 py-4 font-mono text-slate-400">{act.authentication_method}</td>
                      <td className="px-6 py-4 font-mono text-slate-400">{act.ip_address || '—'}</td>
                      <td className="px-6 py-4 text-slate-500 max-w-xs truncate" title={act.user_agent || ''}>
                        {act.user_agent || '—'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </main>
    </div>
  );
}

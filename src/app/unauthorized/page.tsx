import Link from 'next/link';
import { ShieldX, Home, LogOut } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { GradientBackground } from '@/components/ui/gradient-background';

export default function UnauthorizedPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6 bg-slate-950">
      <GradientBackground />

      <div className="relative z-10 w-full max-w-lg text-center">
        <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-red-500/10">
          <ShieldX className="h-8 w-8 text-red-400" />
        </div>

        <p className="text-xs uppercase tracking-widest text-red-400 font-semibold mb-2">
          HTTP 403 &bull; Forbidden
        </p>
        <h1 className="text-3xl font-bold text-white tracking-tight mb-3">
          Administrator Access Required
        </h1>
        <p className="text-sm text-slate-400 leading-relaxed max-w-md mx-auto mb-8">
          Your account is successfully authenticated, but you do not hold active administrative permissions to view this secure management area.
        </p>

        <Card variant="glass" className="p-6 border border-slate-800 text-left mb-8">
          <h4 className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">
            Security Policy Notice
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            All administrative access attempts are logged and monitored under system security policies. If you believe your role permissions should include administrative rights, please request authorization from the Founder or Chief Executive Officer.
          </p>
        </Card>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-medium text-white bg-blue-600 rounded-xl hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/25"
          >
            <Home className="h-4 w-4" />
            Return to Portal Home
          </Link>
          <a
            href="/api/auth/signout"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-medium text-slate-300 bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800 hover:text-white transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </a>
        </div>
      </div>
    </div>
  );
}

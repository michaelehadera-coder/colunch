import { DashboardShell } from "@/components/layout/DashboardShell";
import { requireAuth } from "@/lib/auth";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export default async function DashboardPage() {
  const session = await requireAuth();

  return (
    <DashboardShell session={session}>
      <div className="flex flex-col gap-8 animate-fade-in">
        <div>
          <h2 className="text-2xl font-bold text-white">
            Welcome back, {session.firstName}
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Here&apos;s your daily lunch overview
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card glow="emerald">
            <div className="flex flex-col gap-1">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Quick Actions
              </p>
              <div className="mt-2 flex flex-col gap-2">
                <a
                  href="/dashboard/pool"
                  className="flex items-center gap-2 rounded-lg border border-slate-800/40 bg-slate-800/20 px-3 py-2.5 text-sm text-slate-300 transition-all hover:bg-slate-800/40 hover:text-white"
                >
                  <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                  </svg>
                  View Lunch Pool
                </a>
                <a
                  href="/dashboard/menu"
                  className="flex items-center gap-2 rounded-lg border border-slate-800/40 bg-slate-800/20 px-3 py-2.5 text-sm text-slate-300 transition-all hover:bg-slate-800/40 hover:text-white"
                >
                  <svg className="h-4 w-4 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                  </svg>
                  Browse Menu
                </a>
                {(session.role === "COMPANY_ADMIN" || session.role === "RESTAURANT_PARTNER") && (
                  <a
                    href="/dashboard/manifest"
                    className="flex items-center gap-2 rounded-lg border border-slate-800/40 bg-slate-800/20 px-3 py-2.5 text-sm text-slate-300 transition-all hover:bg-slate-800/40 hover:text-white"
                  >
                    <svg className="h-4 w-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
                    </svg>
                    View Manifest
                  </a>
                )}
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Today&apos;s Status</CardTitle>
            </CardHeader>
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Pool Status</span>
                <Badge variant="emerald" pulse>Open</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Your Role</span>
                <Badge variant="teal">{session.role.replace("_", " ")}</Badge>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Need Help?</CardTitle>
            </CardHeader>
            <p className="text-sm text-slate-400">
              Orders are consolidated daily. Place your order before 10:00 AM for same-day delivery to your office.
            </p>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}

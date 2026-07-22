import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import type { SessionPayload } from "@/lib/auth";

interface DashboardShellProps {
  session: SessionPayload;
  children: React.ReactNode;
}

export function DashboardShell({ session, children }: DashboardShellProps) {
  return (
    <div className="flex min-h-screen">
      <Sidebar
        userRole={session.role}
        companyName="Your Company"
      />
      <div className="flex flex-1 flex-col pl-64">
        <Header
          firstName={session.firstName}
          lastName={session.lastName}
          role={session.role}
        />
        <main className="flex-1 overflow-y-auto p-8">{children}</main>
      </div>
    </div>
  );
}

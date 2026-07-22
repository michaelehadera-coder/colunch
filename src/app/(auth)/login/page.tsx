import { LoginForm } from "@/components/auth/LoginForm";
import { Card } from "@/components/ui/Card";

export default function LoginPage() {
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600">
          <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0A2.704 2.704 0 003 15.546M12 3v12" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-white">
          Co<span className="text-gradient">Lunch</span>
        </h1>
      </div>

      <Card className="w-full">
        <div className="mb-6 text-center">
          <h2 className="text-lg font-semibold text-white">Sign in to your account</h2>
          <p className="mt-1 text-sm text-slate-400">
            Enter your corporate code and credentials
          </p>
        </div>
        <LoginForm />
      </Card>

      <p className="text-center text-xs text-slate-600">
        Enterprise bulk ordering platform &copy; {new Date().getFullYear()}
      </p>
    </div>
  );
}

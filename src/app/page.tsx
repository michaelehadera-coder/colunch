import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-emerald-500/5 blur-[120px]" />
        <div className="absolute right-0 top-1/2 h-[400px] w-[400px] rounded-full bg-teal-500/5 blur-[100px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 text-center">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600">
            <svg className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0A2.704 2.704 0 003 15.546M12 3v12" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Co<span className="text-gradient">Lunch</span>
          </h1>
        </div>

        <p className="max-w-xl text-lg text-slate-400">
          Enterprise bulk food ordering with consolidated single-drop delivery.
          One pool, one order, one delivery.
        </p>

        <div className="flex gap-4">
          <Link
            href="/login"
            className="rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:shadow-emerald-500/30 hover:brightness-110"
          >
            Sign In
          </Link>
          <Link
            href="/login"
            className="rounded-xl border border-slate-700 bg-slate-900/50 px-8 py-3.5 text-sm font-semibold text-slate-300 transition-all hover:border-slate-600 hover:text-white"
          >
            Request Demo
          </Link>
        </div>

        <div className="mt-12 grid max-w-2xl grid-cols-3 gap-8 text-center">
          {[
            { label: "Corporate Pools", desc: "Daily team ordering" },
            { label: "Cutoff Timer", desc: "10:00 AM deadline" },
            { label: "Single-Drop Delivery", desc: "Consolidated manifest" },
          ].map((feature) => (
            <div key={feature.label} className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold text-white">{feature.label}</h3>
              <p className="text-xs text-slate-500">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

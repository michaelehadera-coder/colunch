"use client";

import { getInitials } from "@/lib/utils";

interface HeaderProps {
  firstName: string;
  lastName: string;
  role: string;
}

export function Header({ firstName, lastName, role }: HeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-800/60 bg-slate-950/80 px-8 backdrop-blur-xl">
      <div />
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-medium text-white">
            {firstName} {lastName}
          </p>
          <p className="text-xs text-slate-500">{role.replace("_", " ")}</p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 text-sm font-semibold text-emerald-400 ring-2 ring-emerald-500/20">
          {getInitials(firstName, lastName)}
        </div>
      </div>
    </header>
  );
}

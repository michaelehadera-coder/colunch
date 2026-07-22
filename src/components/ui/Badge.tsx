import { cn } from "@/lib/utils";

interface BadgeProps {
  variant?: "emerald" | "teal" | "amber" | "rose" | "slate" | "violet";
  children: React.ReactNode;
  className?: string;
  pulse?: boolean;
}

export function Badge({
  variant = "slate",
  children,
  className,
  pulse = false,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
        {
          "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20":
            variant === "emerald",
          "bg-teal-500/10 text-teal-400 border border-teal-500/20":
            variant === "teal",
          "bg-amber-500/10 text-amber-400 border border-amber-500/20":
            variant === "amber",
          "bg-rose-500/10 text-rose-400 border border-rose-500/20":
            variant === "rose",
          "bg-slate-500/10 text-slate-400 border border-slate-500/20":
            variant === "slate",
          "bg-violet-500/10 text-violet-400 border border-violet-500/20":
            variant === "violet",
        },
        pulse && "animate-pulse-soft",
        className
      )}
    >
      {pulse && (
        <span
          className={cn("h-1.5 w-1.5 rounded-full", {
            "bg-emerald-400": variant === "emerald",
            "bg-teal-400": variant === "teal",
            "bg-amber-400": variant === "amber",
            "bg-rose-400": variant === "rose",
            "bg-slate-400": variant === "slate",
            "bg-violet-400": variant === "violet",
          })}
        />
      )}
      {children}
    </span>
  );
}

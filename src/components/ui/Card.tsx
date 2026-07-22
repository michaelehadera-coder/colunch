import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  glow?: "emerald" | "teal" | "amber" | "none";
  hover?: boolean;
}

export function Card({
  className,
  children,
  glow = "none",
  hover = false,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-800/60 bg-slate-900/70 p-6 backdrop-blur-sm transition-all duration-300",
        {
          "glow-emerald border-emerald-500/30": glow === "emerald",
          "glow-teal border-teal-500/30": glow === "teal",
          "glow-amber border-amber-500/30": glow === "amber",
          "hover:border-slate-700/80 hover:bg-slate-900/90": hover,
        },
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex items-center justify-between pb-4", className)}
      {...props}
    />
  );
}

export function CardTitle({
  className,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn("text-lg font-semibold text-white", className)}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm text-slate-400", className)}
      {...props}
    />
  );
}

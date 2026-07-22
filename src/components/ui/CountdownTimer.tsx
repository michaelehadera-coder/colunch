"use client";

import { useEffect, useState, useCallback } from "react";
import { cn, getTimeRemaining } from "@/lib/utils";
import { Badge } from "./Badge";

interface CountdownTimerProps {
  targetTime: Date;
  onExpire?: () => void;
  className?: string;
}

export function CountdownTimer({
  targetTime,
  onExpire,
  className,
}: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeRemaining(targetTime));

  const handleTick = useCallback(() => {
    const remaining = getTimeRemaining(targetTime);
    setTimeLeft(remaining);
    if (remaining.total <= 0) {
      onExpire?.();
    }
  }, [targetTime, onExpire]);

  useEffect(() => {
    handleTick();
    const interval = setInterval(handleTick, 1000);
    return () => clearInterval(interval);
  }, [handleTick]);

  const isExpired = timeLeft.total <= 0;
  const isUrgent = timeLeft.total > 0 && timeLeft.total < 1000 * 60 * 30;

  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <Badge
        variant={isExpired ? "rose" : isUrgent ? "amber" : "emerald"}
        pulse={!isExpired}
      >
        {isExpired ? "Cutoff Reached" : "Ordering Open"}
      </Badge>

      <div className="flex items-center gap-2">
        {[
          { value: timeLeft.hours, label: "HRS" },
          { value: timeLeft.minutes, label: "MIN" },
          { value: timeLeft.seconds, label: "SEC" },
        ].map((segment, i) => (
          <div key={segment.label} className="flex items-center gap-2">
            {i > 0 && (
              <span className="text-2xl font-light text-slate-600">:</span>
            )}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex h-16 w-16 items-center justify-center rounded-xl border text-2xl font-bold tabular-nums",
                  isExpired
                    ? "border-slate-700 bg-slate-800/50 text-slate-500"
                    : isUrgent
                      ? "border-amber-500/30 bg-amber-500/5 text-amber-400"
                      : "border-emerald-500/30 bg-emerald-500/5 text-emerald-400"
                )}
              >
                {pad(segment.value)}
              </div>
              <span className="mt-1 text-[10px] font-medium tracking-widest text-slate-500">
                {segment.label}
              </span>
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-slate-500">
        Daily cutoff at 10:00 AM — All orders consolidated for single delivery
      </p>
    </div>
  );
}

import { cn } from "@/lib/utils";
import type { PoolStatus as PoolStatusType } from "@/types";
import { Badge } from "@/components/ui/Badge";

const statusConfig: Record<
  PoolStatusType,
  { label: string; variant: "emerald" | "amber" | "violet"; description: string }
> = {
  OPEN: {
    label: "Open",
    variant: "emerald",
    description: "Accepting orders",
  },
  LOCKED: {
    label: "Locked",
    variant: "amber",
    description: "Cutoff reached",
  },
  DISPATCHED: {
    label: "Dispatched",
    variant: "violet",
    description: "Out for delivery",
  },
};

interface PoolStatusBadgeProps {
  status: PoolStatusType;
  showDescription?: boolean;
  className?: string;
}

export function PoolStatusBadge({
  status,
  showDescription = false,
  className,
}: PoolStatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Badge variant={config.variant} pulse={status === "OPEN"}>
        {config.label}
      </Badge>
      {showDescription && (
        <span className="text-xs text-slate-500">{config.description}</span>
      )}
    </div>
  );
}

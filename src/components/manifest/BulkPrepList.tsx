import { formatCurrency } from "@/lib/utils";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { BulkPrepItem } from "@/types";

interface BulkPrepListProps {
  items: BulkPrepItem[];
  poolName: string;
}

export function BulkPrepList({ items, poolName }: BulkPrepListProps) {
  if (items.length === 0) {
    return (
      <Card className="flex flex-col items-center gap-3 py-12">
        <p className="text-sm text-slate-500">No orders to prepare yet</p>
      </Card>
    );
  }

  const totalMeals = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Card glow="emerald">
      <CardHeader>
        <div className="flex items-center gap-3">
          <CardTitle>Bulk Prep List</CardTitle>
          <Badge variant="emerald">{poolName}</Badge>
        </div>
        <Badge variant="teal">{totalMeals} total meals</Badge>
      </CardHeader>

      <div className="flex flex-col gap-2">
        {items.map((item) => (
          <div
            key={item.mealItemId}
            className="flex items-center gap-4 rounded-xl border border-slate-800/40 bg-slate-800/20 px-4 py-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-lg font-bold text-emerald-400">
              {item.quantity}
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-white">{item.mealName}</p>
              <p className="text-xs text-slate-500">{item.vendorName}</p>
            </div>
            {item.customNotes.length > 0 && (
              <div className="flex flex-wrap gap-1 max-w-[200px]">
                {item.customNotes.slice(0, 3).map((note, i) => (
                  <Badge key={i} variant="slate" className="text-[10px]">
                    {note.length > 30 ? note.slice(0, 30) + "..." : note}
                  </Badge>
                ))}
                {item.customNotes.length > 3 && (
                  <Badge variant="slate" className="text-[10px]">
                    +{item.customNotes.length - 3} more
                  </Badge>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}

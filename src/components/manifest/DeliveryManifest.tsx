import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { DeliveryManifestEntry } from "@/types";

interface DeliveryManifestProps {
  entries: DeliveryManifestEntry[];
  generatedAt: string;
}

export function DeliveryManifest({ entries, generatedAt }: DeliveryManifestProps) {
  if (entries.length === 0) {
    return (
      <Card className="flex flex-col items-center gap-3 py-12">
        <p className="text-sm text-slate-500">No delivery entries</p>
      </Card>
    );
  }

  const grandTotal = entries.reduce((sum, e) => sum + e.totalMeals, 0);

  return (
    <Card glow="teal">
      <CardHeader>
        <div className="flex items-center gap-3">
          <CardTitle>Delivery Manifest</CardTitle>
          <Badge variant="violet">Single-Drop Run</Badge>
        </div>
        <p className="text-xs text-slate-500">
          Generated {new Date(generatedAt).toLocaleTimeString("en-US")}
        </p>
      </CardHeader>

      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-4 rounded-xl border border-slate-800/40 bg-slate-800/20 p-4">
          <div>
            <p className="text-xs text-slate-500">Drop Points</p>
            <p className="text-xl font-bold text-white">{entries.length}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Total Meals</p>
            <p className="text-xl font-bold text-emerald-400">{grandTotal}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Status</p>
            <Badge variant="emerald" pulse className="mt-1">Ready</Badge>
          </div>
        </div>

        {entries.map((entry, index) => (
          <div
            key={index}
            className="rounded-xl border border-slate-800/40 bg-slate-800/20 p-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/10 text-xs font-bold text-emerald-400">
                    {index + 1}
                  </span>
                  <p className="font-semibold text-white">{entry.companyName}</p>
                </div>
                <p className="mt-1 ml-8 text-sm text-slate-400">
                  {entry.deliveryAddress}
                </p>
              </div>
              <Badge variant="teal">{entry.totalMeals} meals</Badge>
            </div>

            <div className="mt-3 ml-8 flex flex-col gap-1.5">
              {entry.orders.map((order, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-sm text-slate-300"
                >
                  <span className="h-1 w-1 rounded-full bg-slate-600" />
                  <span className="font-medium">{order.employeeName}</span>
                  <span className="text-slate-500">—</span>
                  <span>{order.mealName}</span>
                  {order.customNotes && (
                    <span className="text-xs text-slate-500 italic">
                      ({order.customNotes})
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

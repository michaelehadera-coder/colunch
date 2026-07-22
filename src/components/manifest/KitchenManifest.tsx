import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { AggregatedManifest, BulkPrepItem } from "@/types";

interface KitchenManifestProps {
  manifest: AggregatedManifest;
}

function aggregatePrepItems(pools: AggregatedManifest["pools"]): BulkPrepItem[] {
  const map = new Map<
    string,
    { mealName: string; vendorName: string; quantity: number; customNotes: string[]; mealItemId: string }
  >();

  for (const pool of pools) {
    for (const item of pool.bulkPrepList) {
      const existing = map.get(item.mealItemId);
      if (existing) {
        existing.quantity += item.quantity;
        existing.customNotes.push(...item.customNotes);
      } else {
        map.set(item.mealItemId, { ...item });
      }
    }
  }

  return Array.from(map.values()).sort((a, b) => b.quantity - a.quantity);
}

export function KitchenManifest({ manifest }: KitchenManifestProps) {
  const aggregated = aggregatePrepItems(manifest.pools);
  const totalMeals = aggregated.reduce((sum, item) => sum + item.quantity, 0);
  const totalCompanies = manifest.pools.length;

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-white">Kitchen Manifest</h2>
        <p className="mt-1 text-sm text-slate-400">
          Consolidated prep instructions for all company orders
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card glow="emerald">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Total Meals
          </p>
          <p className="mt-1 text-3xl font-bold text-white">{totalMeals}</p>
        </Card>
        <Card glow="teal">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Companies
          </p>
          <p className="mt-1 text-3xl font-bold text-white">{totalCompanies}</p>
        </Card>
        <Card>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Unique Items
          </p>
          <p className="mt-1 text-3xl font-bold text-white">{aggregated.length}</p>
        </Card>
      </div>

      <Card glow="emerald">
        <CardHeader>
          <CardTitle>Bulk Prep Instructions</CardTitle>
          <Badge variant="emerald">All Companies Combined</Badge>
        </CardHeader>

        <div className="flex flex-col gap-2">
          {aggregated.map((item) => (
            <div
              key={item.mealItemId}
              className="flex items-center gap-4 rounded-xl border border-slate-800/40 bg-slate-800/20 px-4 py-3"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-xl font-bold text-emerald-400">
                {item.quantity}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-white">{item.mealName}</p>
                <p className="text-xs text-slate-500">{item.vendorName}</p>
              </div>
              {item.customNotes.length > 0 && (
                <div className="flex flex-col gap-1 max-w-[250px]">
                  {item.customNotes.filter(n => n.length > 0).slice(0, 5).map((note, i) => (
                    <p key={i} className="text-xs text-slate-400">
                      &bull; {note}
                    </p>
                  ))}
                  {item.customNotes.filter(n => n.length > 0).length > 5 && (
                    <p className="text-xs text-slate-500">
                      +{item.customNotes.filter(n => n.length > 0).length - 5} more notes
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      {manifest.pools.map((pool) => (
        <Card key={pool.poolId}>
          <CardHeader>
            <CardTitle className="text-base">{pool.companyName}</CardTitle>
            <Badge variant="slate">{pool.totalOrders} orders</Badge>
          </CardHeader>
          <p className="text-sm text-slate-400">{pool.deliveryAddress}</p>
        </Card>
      ))}
    </div>
  );
}

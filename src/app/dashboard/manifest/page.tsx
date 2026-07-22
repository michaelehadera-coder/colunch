import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { BulkPrepList } from "@/components/manifest/BulkPrepList";
import { DeliveryManifest } from "@/components/manifest/DeliveryManifest";
import type { BulkPrepItem, DeliveryManifestEntry } from "@/types";

export default async function ManifestPage() {
  const session = await requireAuth();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const pools = await prisma.lunchPool.findMany({
    where: {
      activeDate: today,
      status: { in: ["LOCKED", "DISPATCHED"] },
    },
    include: {
      company: true,
      employeeOrders: {
        include: {
          user: { select: { id: true, firstName: true, lastName: true } },
          mealItem: {
            include: {
              lunchMenu: { include: { vendorRestaurant: true } },
            },
          },
        },
      },
    },
  });

  const allBulkPrepItems: BulkPrepItem[] = [];
  const deliveryEntries: DeliveryManifestEntry[] = [];

  for (const pool of pools) {
    const mealMap = new Map<
      string,
      { mealName: string; vendorName: string; quantity: number; customNotes: string[]; mealItemId: string }
    >();

    const orderList: DeliveryManifestEntry["orders"] = [];

    for (const order of pool.employeeOrders) {
      const key = order.mealItemId;
      const existing = mealMap.get(key);
      if (existing) {
        existing.quantity += 1;
        if (order.customNotes) existing.customNotes.push(order.customNotes);
      } else {
        mealMap.set(key, {
          mealName: order.mealItem.name,
          vendorName: order.mealItem.lunchMenu.vendorRestaurant.name,
          quantity: 1,
          customNotes: order.customNotes ? [order.customNotes] : [],
          mealItemId: key,
        });
      }

      orderList.push({
        employeeName: `${order.user.firstName} ${order.user.lastName}`,
        mealName: order.mealItem.name,
        customNotes: order.customNotes,
      });
    }

    allBulkPrepItems.push(...Array.from(mealMap.values()));

    deliveryEntries.push({
      companyName: pool.company.name,
      deliveryAddress: pool.company.deliveryAddress,
      totalMeals: pool.employeeOrders.length,
      orders: orderList,
    });
  }

  return (
    <DashboardShell session={session}>
      <div className="flex flex-col gap-8 animate-fade-in">
        <div>
          <h2 className="text-2xl font-bold text-white">
            Delivery & Kitchen Manifest
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Consolidated view for today&apos;s single-drop delivery run
          </p>
        </div>

        <BulkPrepList items={allBulkPrepItems} poolName="All Companies" />

        <DeliveryManifest
          entries={deliveryEntries}
          generatedAt={new Date().toISOString()}
        />
      </div>
    </DashboardShell>
  );
}

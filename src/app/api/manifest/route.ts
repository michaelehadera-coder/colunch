import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { BulkPrepItem, DeliveryManifestEntry, AggregatedManifest } from "@/types";

export async function GET(request: Request) {
  try {
    const userRole = request.headers.get("x-user-role");

    if (
      userRole !== "COMPANY_ADMIN" &&
      userRole !== "RESTAURANT_PARTNER"
    ) {
      return NextResponse.json(
        { error: "Insufficient permissions" },
        { status: 403 }
      );
    }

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

    const manifestPools: AggregatedManifest["pools"] = [];

    for (const pool of pools) {
      const mealMap = new Map<
        string,
        BulkPrepItem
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

      manifestPools.push({
        poolId: pool.id,
        companyName: pool.company.name,
        deliveryAddress: pool.company.deliveryAddress,
        totalOrders: pool.employeeOrders.length,
        bulkPrepList: Array.from(mealMap.values()),
        orders: orderList,
      });
    }

    const manifest: AggregatedManifest = {
      pools: manifestPools,
      generatedAt: new Date().toISOString(),
    };

    return NextResponse.json({ manifest });
  } catch (error) {
    console.error("Manifest fetch error:", error);
    return NextResponse.json(
      { error: "Failed to generate manifest" },
      { status: 500 }
    );
  }
}

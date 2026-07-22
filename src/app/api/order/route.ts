import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const userId = request.headers.get("x-user-id");
    const companyId = request.headers.get("x-company-id");

    if (!userId || !companyId) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { poolId, mealItemId, customNotes, paymentMethod, isSubsidized } =
      body;

    if (!poolId || !mealItemId) {
      return NextResponse.json(
        { error: "Pool ID and meal item ID are required" },
        { status: 400 }
      );
    }

    const pool = await prisma.lunchPool.findFirst({
      where: {
        id: poolId,
        companyId,
      },
    });

    if (!pool) {
      return NextResponse.json(
        { error: "Pool not found" },
        { status: 404 }
      );
    }

    if (pool.status !== "OPEN") {
      return NextResponse.json(
        { error: "This lunch pool is no longer accepting orders" },
        { status: 400 }
      );
    }

    if (new Date() > pool.cutoffTime) {
      await prisma.lunchPool.update({
        where: { id: poolId },
        data: { status: "LOCKED" },
      });
      return NextResponse.json(
        { error: "Order cutoff time has passed" },
        { status: 400 }
      );
    }

    const mealItem = await prisma.mealItem.findFirst({
      where: {
        id: mealItemId,
        isAvailable: true,
      },
    });

    if (!mealItem) {
      return NextResponse.json(
        { error: "Meal item not found or unavailable" },
        { status: 404 }
      );
    }

    const existingOrder = await prisma.employeeOrder.findUnique({
      where: {
        userId_lunchPoolId: {
          userId,
          lunchPoolId: poolId,
        },
      },
    });

    let order;
    if (existingOrder) {
      order = await prisma.employeeOrder.update({
        where: { id: existingOrder.id },
        data: {
          mealItemId,
          customNotes: customNotes || null,
          paymentMethod: paymentMethod || "CORPORATE_SUBSIDY",
          isSubsidized: isSubsidized ?? true,
        },
        include: {
          mealItem: true,
        },
      });
    } else {
      order = await prisma.employeeOrder.create({
        data: {
          userId,
          lunchPoolId: poolId,
          mealItemId,
          customNotes: customNotes || null,
          paymentMethod: paymentMethod || "CORPORATE_SUBSIDY",
          isSubsidized: isSubsidized ?? true,
          status: "PLACED",
        },
        include: {
          mealItem: true,
        },
      });
    }

    return NextResponse.json({ order }, { status: existingOrder ? 200 : 201 });
  } catch (error) {
    console.error("Order error:", error);
    return NextResponse.json(
      { error: "Failed to place order" },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const userId = request.headers.get("x-user-id");
    const companyId = request.headers.get("x-company-id");

    if (!userId || !companyId) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const pool = await prisma.lunchPool.findUnique({
      where: {
        companyId_activeDate: {
          companyId,
          activeDate: today,
        },
      },
    });

    if (!pool) {
      return NextResponse.json({ orders: [] });
    }

    const orders = await prisma.employeeOrder.findMany({
      where: {
        userId,
        lunchPoolId: pool.id,
      },
      include: {
        mealItem: {
          include: {
            lunchMenu: {
              include: {
                vendorRestaurant: true,
              },
            },
          },
        },
      },
    });

    return NextResponse.json({ orders });
  } catch (error) {
    console.error("Orders fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}

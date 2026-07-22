import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const companyId = request.headers.get("x-company-id");
    const userRole = request.headers.get("x-user-role");

    if (!companyId) {
      return NextResponse.json(
        { error: "Company ID required" },
        { status: 400 }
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
      include: {
        company: true,
        employeeOrders: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                avatarUrl: true,
              },
            },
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
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!pool) {
      const cutoff = new Date(today);
      cutoff.setHours(10, 0, 0, 0);

      const newPool = await prisma.lunchPool.create({
        data: {
          companyId,
          activeDate: today,
          cutoffTime: cutoff,
          status: "OPEN",
        },
        include: {
          company: true,
          employeeOrders: {
            include: {
              user: {
                select: {
                  id: true,
                  firstName: true,
                  lastName: true,
                  avatarUrl: true,
                },
              },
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
          },
        },
      });

      return NextResponse.json({ pool: newPool });
    }

    return NextResponse.json({ pool });
  } catch (error) {
    console.error("Pool fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch pool" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const companyId = request.headers.get("x-company-id");
    const userRole = request.headers.get("x-user-role");

    if (userRole !== "COMPANY_ADMIN" && userRole !== "RESTAURANT_PARTNER") {
      return NextResponse.json(
        { error: "Insufficient permissions" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { poolId, status } = body;

    if (!poolId || !status) {
      return NextResponse.json(
        { error: "Pool ID and status are required" },
        { status: 400 }
      );
    }

    const validStatuses = ["OPEN", "LOCKED", "DISPATCHED"];
    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        { error: "Invalid status" },
        { status: 400 }
      );
    }

    const pool = await prisma.lunchPool.update({
      where: {
        id: poolId,
        companyId: companyId ?? undefined,
      },
      data: { status },
      include: {
        company: true,
        employeeOrders: true,
      },
    });

    return NextResponse.json({ pool });
  } catch (error) {
    console.error("Pool update error:", error);
    return NextResponse.json(
      { error: "Failed to update pool" },
      { status: 500 }
    );
  }
}

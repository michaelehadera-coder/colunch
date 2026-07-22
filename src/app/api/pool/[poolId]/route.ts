import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ poolId: string }> }
) {
  try {
    const { poolId } = await params;
    const companyId = request.headers.get("x-company-id");

    const pool = await prisma.lunchPool.findFirst({
      where: {
        id: poolId,
        companyId: companyId ?? undefined,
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
      return NextResponse.json(
        { error: "Pool not found" },
        { status: 404 }
      );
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

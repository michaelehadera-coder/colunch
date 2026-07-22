import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const companyId = request.headers.get("x-company-id");

    if (!companyId) {
      return NextResponse.json(
        { error: "Company ID required" },
        { status: 400 }
      );
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const menus = await prisma.lunchMenu.findMany({
      where: {
        activeDate: today,
        isActive: true,
      },
      include: {
        vendorRestaurant: true,
        mealItems: {
          where: { isAvailable: true },
          orderBy: { price: "asc" },
        },
      },
    });

    return NextResponse.json({ menus });
  } catch (error) {
    console.error("Menus fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch menus" },
      { status: 500 }
    );
  }
}

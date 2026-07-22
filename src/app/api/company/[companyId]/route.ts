import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ companyId: string }> }
) {
  try {
    const { companyId } = await params;
    const requestCompanyId = request.headers.get("x-company-id");
    const userRole = request.headers.get("x-user-role");

    if (
      userRole !== "COMPANY_ADMIN" &&
      requestCompanyId !== companyId
    ) {
      return NextResponse.json(
        { error: "Insufficient permissions" },
        { status: 403 }
      );
    }

    const company = await prisma.company.findUnique({
      where: { id: companyId },
      include: {
        _count: {
          select: { users: true, lunchPools: true },
        },
      },
    });

    if (!company) {
      return NextResponse.json(
        { error: "Company not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ company });
  } catch (error) {
    console.error("Company fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch company" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ companyId: string }> }
) {
  try {
    const { companyId } = await params;
    const userRole = request.headers.get("x-user-role");
    const requestCompanyId = request.headers.get("x-company-id");

    if (userRole !== "COMPANY_ADMIN" || requestCompanyId !== companyId) {
      return NextResponse.json(
        { error: "Only company admins can update company settings" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { name, deliveryAddress, allowancePerEmployee } = body;

    const company = await prisma.company.update({
      where: { id: companyId },
      data: {
        ...(name && { name }),
        ...(deliveryAddress && { deliveryAddress }),
        ...(allowancePerEmployee !== undefined && { allowancePerEmployee }),
      },
    });

    return NextResponse.json({ company });
  } catch (error) {
    console.error("Company update error:", error);
    return NextResponse.json(
      { error: "Failed to update company" },
      { status: 500 }
    );
  }
}

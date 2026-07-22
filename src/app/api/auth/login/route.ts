import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyPassword, createSessionToken, setSessionCookie } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password, corporateCode } = body;

    if (!email || !password || !corporateCode) {
      return NextResponse.json(
        { error: "Email, password, and corporate code are required" },
        { status: 400 }
      );
    }

    const company = await prisma.company.findUnique({
      where: { corporateCode },
    });

    if (!company) {
      return NextResponse.json(
        { error: "Invalid corporate code" },
        { status: 401 }
      );
    }

    const user = await prisma.user.findFirst({
      where: {
        email,
        companyId: company.id,
        isActive: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: "No account found with this email for this company" },
        { status: 401 }
      );
    }

    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) {
      return NextResponse.json(
        { error: "Invalid password" },
        { status: 401 }
      );
    }

    const token = await createSessionToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      companyId: user.companyId,
      firstName: user.firstName,
      lastName: user.lastName,
    });

    await setSessionCookie(token);

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

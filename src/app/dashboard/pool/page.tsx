import { DashboardShell } from "@/components/layout/DashboardShell";
import { requireAuth } from "@/lib/auth";
import { PoolDashboard } from "@/components/pool/PoolDashboard";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export default async function PoolPage() {
  const session = await requireAuth();

  if (!session.companyId) {
    redirect("/dashboard");
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let pool = await prisma.lunchPool.findUnique({
    where: {
      companyId_activeDate: {
        companyId: session.companyId,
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

    pool = await prisma.lunchPool.create({
      data: {
        companyId: session.companyId,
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
          orderBy: { createdAt: "desc" },
        },
      },
    });
  }

  return (
    <DashboardShell session={session}>
      <PoolDashboard pool={pool} />
    </DashboardShell>
  );
}

import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import MenuPageClient from "./MenuPageClient";

export default async function MenuPage() {
  const session = await requireAuth();

  if (!session.companyId) {
    redirect("/dashboard");
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const pool = await prisma.lunchPool.findUnique({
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
          user: { select: { id: true, firstName: true, lastName: true, avatarUrl: true } },
          mealItem: { include: { lunchMenu: { include: { vendorRestaurant: true } } } },
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!pool) {
    redirect("/dashboard/pool");
  }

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

  const serializedMenus = menus.map((menu) => ({
    ...menu,
    activeDate: menu.activeDate.toISOString(),
    createdAt: menu.createdAt.toISOString(),
    updatedAt: menu.updatedAt.toISOString(),
    mealItems: menu.mealItems.map((item) => ({
      ...item,
      price: item.price.toString(),
      createdAt: item.createdAt.toISOString(),
      updatedAt: item.updatedAt.toISOString(),
    })),
  }));

  const serializedPool = pool
    ? {
        ...pool,
        activeDate: pool.activeDate.toISOString(),
        cutoffTime: pool.cutoffTime.toISOString(),
        createdAt: pool.createdAt.toISOString(),
        updatedAt: pool.updatedAt.toISOString(),
        company: {
          ...pool.company,
          allowancePerEmployee: pool.company.allowancePerEmployee.toString(),
          createdAt: pool.company.createdAt.toISOString(),
          updatedAt: pool.company.updatedAt.toISOString(),
        },
        employeeOrders: pool.employeeOrders.map((o) => ({
          ...o,
          createdAt: o.createdAt.toISOString(),
          updatedAt: o.updatedAt.toISOString(),
          mealItem: {
            ...o.mealItem,
            price: o.mealItem.price.toString(),
            createdAt: o.mealItem.createdAt.toISOString(),
            updatedAt: o.mealItem.updatedAt.toISOString(),
            lunchMenu: {
              ...o.mealItem.lunchMenu,
              activeDate: o.mealItem.lunchMenu.activeDate.toISOString(),
              createdAt: o.mealItem.lunchMenu.createdAt.toISOString(),
              updatedAt: o.mealItem.lunchMenu.updatedAt.toISOString(),
            },
          },
        })),
      }
    : null;

  return (
    <MenuPageClient
      initialData={{
        session,
        menus: serializedMenus as any,
        pool: serializedPool as any,
      }}
    />
  );
}

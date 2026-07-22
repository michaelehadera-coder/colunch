"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { VendorCatalog } from "@/components/menu/VendorCatalog";
import { OrderSummary } from "@/components/order/OrderSummary";
import type { LunchMenuWithItems, MealItem, PaymentMethod, LunchPoolWithDetails } from "@/types";

interface MenuPageData {
  session: {
    userId: string;
    email: string;
    role: string;
    companyId: string | null;
    firstName: string;
    lastName: string;
  };
  menus: LunchMenuWithItems[];
  pool: LunchPoolWithDetails | null;
}

export default function MenuPageClient({ initialData }: { initialData: MenuPageData }) {
  const router = useRouter();
  const { session, menus, pool } = initialData;
  const [selectedMeal, setSelectedMeal] = useState<MealItem | null>(null);
  const [customNotes, setCustomNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("CORPORATE_SUBSIDY");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [poolLocked, setPoolLocked] = useState(pool?.status !== "OPEN");

  const handleOrderSelect = useCallback((meal: MealItem, notes: string) => {
    setSelectedMeal(meal);
    setCustomNotes(notes);
  }, []);

  const handleCheckout = useCallback(async () => {
    if (!selectedMeal || !pool) return;
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          poolId: pool.id,
          mealItemId: selectedMeal.id,
          customNotes,
          paymentMethod,
          isSubsidized: paymentMethod === "CORPORATE_SUBSIDY",
        }),
      });

      if (res.ok) {
        setSelectedMeal(null);
        setCustomNotes("");
        router.refresh();
      } else {
        const data = await res.json();
        alert(data.error || "Failed to place order");
      }
    } catch {
      alert("Network error");
    } finally {
      setIsSubmitting(false);
    }
  }, [selectedMeal, pool, customNotes, paymentMethod, router]);

  const handleCancel = useCallback(() => {
    setSelectedMeal(null);
    setCustomNotes("");
  }, []);

  return (
    <DashboardShell session={session}>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 animate-fade-in">
        <div className="lg:col-span-2">
          <VendorCatalog
            menus={menus}
            onOrderSelect={handleOrderSelect}
            selectedMealId={selectedMeal?.id}
            disabled={poolLocked}
          />
        </div>
        <div>
          <div className="sticky top-8">
            <OrderSummary
              selectedMeal={selectedMeal}
              customNotes={customNotes}
              paymentMethod={paymentMethod}
              onPaymentMethodChange={setPaymentMethod}
              onCheckout={handleCheckout}
              onCancel={handleCancel}
              isSubmitting={isSubmitting}
              disabled={poolLocked}
            />
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

"use client";

import { formatCurrency } from "@/lib/utils";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import type { MealItem, PaymentMethod } from "@/types";

interface OrderSummaryProps {
  selectedMeal: MealItem | null;
  customNotes: string;
  paymentMethod: PaymentMethod;
  onPaymentMethodChange: (method: PaymentMethod) => void;
  onCheckout: () => void;
  onCancel: () => void;
  isSubmitting?: boolean;
  disabled?: boolean;
}

export function OrderSummary({
  selectedMeal,
  customNotes,
  paymentMethod,
  onPaymentMethodChange,
  onCheckout,
  onCancel,
  isSubmitting = false,
  disabled = false,
}: OrderSummaryProps) {
  if (!selectedMeal) {
    return (
      <Card className="flex flex-col items-center gap-3 py-10">
        <svg className="h-10 w-10 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
        </svg>
        <p className="text-sm text-slate-500">
          Select a meal to see your order summary
        </p>
      </Card>
    );
  }

  const paymentOptions: { value: PaymentMethod; label: string; desc: string }[] =
    [
      {
        value: "CORPORATE_SUBSIDY",
        label: "Corporate Subsidy",
        desc: "Use your company allowance",
      },
      {
        value: "TELEBIRR",
        label: "Telebirr",
        desc: "Mobile payment",
      },
      {
        value: "PERSONAL_BALANCE",
        label: "Personal Balance",
        desc: "Pay from your wallet",
      },
    ];

  return (
    <Card glow="emerald" className="flex flex-col gap-5">
      <CardHeader>
        <CardTitle>Order Summary</CardTitle>
      </CardHeader>

      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-semibold text-white">{selectedMeal.name}</p>
            {selectedMeal.description && (
              <p className="mt-0.5 text-xs text-slate-400 line-clamp-2">
                {selectedMeal.description}
              </p>
            )}
          </div>
          <p className="text-lg font-bold text-emerald-400">
            {formatCurrency(Number(selectedMeal.price))}
          </p>
        </div>

        {customNotes && (
          <div className="rounded-lg border border-slate-800/40 bg-slate-800/20 px-3 py-2">
            <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
              Custom Notes
            </p>
            <p className="mt-0.5 text-sm text-slate-300">{customNotes}</p>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium text-slate-400">Payment Method</p>
        {paymentOptions.map((option) => (
          <label
            key={option.value}
            className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-all ${
              paymentMethod === option.value
                ? "border-emerald-500/40 bg-emerald-500/5"
                : "border-slate-800/40 bg-slate-800/20 hover:border-slate-700"
            }`}
          >
            <input
              type="radio"
              name="payment"
              value={option.value}
              checked={paymentMethod === option.value}
              onChange={() => onPaymentMethodChange(option.value)}
              className="h-4 w-4 accent-emerald-500"
            />
            <div>
              <p className="text-sm font-medium text-white">{option.label}</p>
              <p className="text-xs text-slate-500">{option.desc}</p>
            </div>
          </label>
        ))}
      </div>

      <div className="flex gap-3">
        <Button
          variant="ghost"
          onClick={onCancel}
          disabled={isSubmitting}
          className="flex-1"
        >
          Cancel
        </Button>
        <Button
          onClick={onCheckout}
          disabled={isSubmitting || disabled}
          className="flex-1"
        >
          {isSubmitting ? "Placing Order..." : "Place Order"}
        </Button>
      </div>
    </Card>
  );
}

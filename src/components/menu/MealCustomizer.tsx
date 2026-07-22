"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency } from "@/lib/utils";
import type { MealItem } from "@/types";

interface MealCustomizerProps {
  meal: MealItem | null;
  open: boolean;
  onClose: () => void;
  onConfirm: (meal: MealItem, notes: string) => void;
}

export function MealCustomizer({
  meal,
  open,
  onClose,
  onConfirm,
}: MealCustomizerProps) {
  const [notes, setNotes] = useState("");

  if (!meal) return null;

  function handleConfirm() {
    onConfirm(meal, notes);
    setNotes("");
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title="Customize Your Order">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-3">
          <h3 className="text-lg font-semibold text-white">{meal.name}</h3>
          {meal.description && (
            <p className="text-sm text-slate-400">{meal.description}</p>
          )}
          <div className="flex flex-wrap gap-1.5">
            {meal.isVegetarian && <Badge variant="emerald">Vegetarian</Badge>}
            {meal.isVegan && <Badge variant="emerald">Vegan</Badge>}
            {meal.isGlutenFree && <Badge variant="teal">Gluten-Free</Badge>}
          </div>
          <p className="text-xl font-bold text-emerald-400">
            {formatCurrency(Number(meal.price))}
          </p>
        </div>

        <Input
          label="Special Instructions"
          placeholder="e.g. Extra spicy, no onions, allergies..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        <div className="flex gap-3">
          <Button variant="ghost" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button onClick={handleConfirm} className="flex-1">
            Add to Order
          </Button>
        </div>
      </div>
    </Modal>
  );
}

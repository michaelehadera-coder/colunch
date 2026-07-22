"use client";

import { useState } from "react";
import { MealCard } from "./MealCard";
import { MealCustomizer } from "./MealCustomizer";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { LunchMenuWithItems, MealItem } from "@/types";

interface VendorCatalogProps {
  menus: LunchMenuWithItems[];
  onOrderSelect: (meal: MealItem, notes: string) => void;
  selectedMealId?: string;
  disabled?: boolean;
}

export function VendorCatalog({
  menus,
  onOrderSelect,
  selectedMealId,
  disabled = false,
}: VendorCatalogProps) {
  const [customizerMeal, setCustomizerMeal] = useState<MealItem | null>(null);
  const [customizerOpen, setCustomizerOpen] = useState(false);

  function handleMealSelect(meal: MealItem) {
    if (meal.isAvailable && !disabled) {
      setCustomizerMeal(meal);
      setCustomizerOpen(true);
    }
  }

  return (
    <div className="flex flex-col gap-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-white">Catering Menu</h2>
        <p className="mt-1 text-sm text-slate-400">
          Select your meal from today&apos;s curated restaurant partners
        </p>
      </div>

      {menus.length === 0 ? (
        <Card className="flex flex-col items-center gap-3 py-12">
          <svg className="h-12 w-12 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
          </svg>
          <p className="text-sm text-slate-500">No menus available for today</p>
        </Card>
      ) : (
        menus.map((menu) => (
          <div key={menu.id} className="flex flex-col gap-4">
            <Card className="border-emerald-500/10">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  {menu.vendorRestaurant.logoUrl ? (
                    <img
                      src={menu.vendorRestaurant.logoUrl}
                      alt={menu.vendorRestaurant.name}
                      className="h-10 w-10 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500/20 to-teal-500/20 text-sm font-bold text-emerald-400">
                      {menu.vendorRestaurant.name[0]}
                    </div>
                  )}
                  <div>
                    <CardTitle>{menu.vendorRestaurant.name}</CardTitle>
                    <Badge variant="teal" className="mt-1">
                      {menu.vendorRestaurant.cuisineType}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {menu.mealItems.map((meal) => (
                <MealCard
                  key={meal.id}
                  meal={meal}
                  selected={meal.id === selectedMealId}
                  onSelect={handleMealSelect}
                  disabled={disabled}
                />
              ))}
            </div>
          </div>
        ))
      )}

      <MealCustomizer
        meal={customizerMeal}
        open={customizerOpen}
        onClose={() => {
          setCustomizerOpen(false);
          setCustomizerMeal(null);
        }}
        onConfirm={onOrderSelect}
      />
    </div>
  );
}

"use client";

import { cn, formatCurrency } from "@/lib/utils";
import type { MealItem } from "@/types";
import { Badge } from "@/components/ui/Badge";

interface MealCardProps {
  meal: MealItem;
  selected?: boolean;
  onSelect: (meal: MealItem) => void;
  disabled?: boolean;
}

export function MealCard({
  meal,
  selected = false,
  onSelect,
  disabled = false,
}: MealCardProps) {
  return (
    <button
      onClick={() => onSelect(meal)}
      disabled={disabled || !meal.isAvailable}
      className={cn(
        "group flex w-full flex-col gap-3 rounded-2xl border p-5 text-left transition-all duration-300",
        selected
          ? "border-emerald-500/40 bg-emerald-500/5 shadow-lg shadow-emerald-500/10"
          : "border-slate-800/60 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-900/80",
        (disabled || !meal.isAvailable) &&
          "opacity-50 cursor-not-allowed"
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h4 className="text-base font-semibold text-white group-hover:text-emerald-400 transition-colors">
            {meal.name}
          </h4>
          {meal.description && (
            <p className="mt-1 text-sm text-slate-400 line-clamp-2">
              {meal.description}
            </p>
          )}
        </div>
        <p className="ml-3 text-lg font-bold text-emerald-400">
          {formatCurrency(Number(meal.price))}
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {meal.isVegetarian && (
          <Badge variant="emerald">Vegetarian</Badge>
        )}
        {meal.isVegan && <Badge variant="emerald">Vegan</Badge>}
        {meal.isGlutenFree && (
          <Badge variant="teal">Gluten-Free</Badge>
        )}
        {meal.nutritionalTags?.split(",").map((tag) => (
          <Badge key={tag.trim()} variant="slate">
            {tag.trim()}
          </Badge>
        ))}
      </div>

      {selected && (
        <div className="flex items-center gap-2 text-sm text-emerald-400">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
          Selected
        </div>
      )}

      {!meal.isAvailable && (
        <p className="text-xs text-rose-400">Currently unavailable</p>
      )}
    </button>
  );
}

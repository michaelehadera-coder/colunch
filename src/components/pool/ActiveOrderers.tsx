"use client";

import { cn, getInitials } from "@/lib/utils";
import type { EmployeeOrderWithDetails } from "@/types";

interface ActiveOrderersProps {
  orders: EmployeeOrderWithDetails[];
  className?: string;
}

export function ActiveOrderers({ orders, className }: ActiveOrderersProps) {
  const uniqueOrderers = orders.reduce(
    (acc, order) => {
      if (!acc.find((o) => o.user.id === order.user.id)) {
        acc.push(order);
      }
      return acc;
    },
    [] as EmployeeOrderWithDetails[]
  );

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold text-white">
          Who&apos;s ordering today
        </h4>
        <span className="text-xs text-slate-500">
          {uniqueOrderers.length} {uniqueOrderers.length === 1 ? "person" : "people"}
        </span>
      </div>

      {uniqueOrderers.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-slate-700/50 py-8 text-center">
          <svg className="h-8 w-8 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
          </svg>
          <p className="text-sm text-slate-500">
            No orders yet — be the first!
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {uniqueOrderers.map((order) => (
            <div
              key={order.user.id}
              className="flex items-center gap-3 rounded-xl border border-slate-800/40 bg-slate-800/20 px-4 py-3 transition-all hover:bg-slate-800/40"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 text-xs font-semibold text-emerald-400">
                {getInitials(order.user.firstName, order.user.lastName)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {order.user.firstName} {order.user.lastName}
                </p>
                <p className="text-xs text-slate-500 truncate">
                  {order.mealItem.name}
                  {order.customNotes ? ` · ${order.customNotes}` : ""}
                </p>
              </div>
              <div className="text-xs text-slate-500">
                {new Date(order.createdAt).toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import { useState, useCallback } from "react";
import { CountdownTimer } from "@/components/ui/CountdownTimer";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { PoolStatusBadge } from "./PoolStatusBadge";
import { ActiveOrderers } from "./ActiveOrderers";
import type { LunchPoolWithDetails } from "@/types";

interface PoolDashboardProps {
  pool: LunchPoolWithDetails;
  onStatusChange?: (status: string) => void;
}

export function PoolDashboard({ pool, onStatusChange }: PoolDashboardProps) {
  const [currentStatus, setCurrentStatus] = useState(pool.status);

  const handleExpire = useCallback(() => {
    setCurrentStatus("LOCKED");
    onStatusChange?.("LOCKED");
  }, [onStatusChange]);

  const totalOrders = pool.employeeOrders.length;
  const totalSubsidized = pool.employeeOrders.filter(
    (o) => o.isSubsidized
  ).length;

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            Today&apos;s Lunch Pool
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            {new Date(pool.activeDate).toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <PoolStatusBadge status={currentStatus} showDescription />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card
          glow={currentStatus === "OPEN" ? "emerald" : currentStatus === "LOCKED" ? "amber" : "none"}
          className="lg:col-span-2 flex flex-col items-center justify-center py-8"
        >
          <CountdownTimer
            targetTime={new Date(pool.cutoffTime)}
            onExpire={handleExpire}
          />
        </Card>

        <div className="flex flex-col gap-4">
          <Card glow="teal">
            <div className="flex flex-col gap-1">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Total Orders
              </p>
              <p className="text-3xl font-bold text-white">{totalOrders}</p>
              <p className="text-xs text-slate-500">
                {totalSubsidized} subsidized
              </p>
            </div>
          </Card>
          <Card>
            <div className="flex flex-col gap-1">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Delivery Address
              </p>
              <p className="text-sm text-white leading-relaxed">
                {pool.company.deliveryAddress}
              </p>
            </div>
          </Card>
          <Card>
            <div className="flex flex-col gap-1">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Per-Employee Allowance
              </p>
              <p className="text-2xl font-bold text-emerald-400">
                {new Intl.NumberFormat("en-ET", {
                  style: "currency",
                  currency: "ETB",
                  minimumFractionDigits: 0,
                }).format(Number(pool.company.allowancePerEmployee))}
              </p>
            </div>
          </Card>
        </div>
      </div>

      <Card>
        <ActiveOrderers orders={pool.employeeOrders} />
      </Card>
    </div>
  );
}

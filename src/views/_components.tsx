"use client";

import * as React from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { formatSignedPct } from "@/lib/format";

// Named series tokens used consistently across views.
export const SERIES = {
  exchange: "var(--chart-2)", // emerald
  shopNow: "var(--chart-1)", // indigo
  storeCredit: "var(--chart-4)", // violet
  refund: "var(--chart-5)", // rose / leaked
  neutral: "var(--muted-foreground)",
} as const;

export function MetricCard({
  label,
  value,
  sub,
  change,
  changeDirection,
}: {
  label: string;
  value: React.ReactNode;
  sub?: string;
  change?: number;
  changeDirection?: "up" | "down";
}) {
  const hasChange = typeof change === "number";
  const up = changeDirection === "up";
  return (
    <Card className="min-w-[180px] flex-1">
      <CardHeader className="pb-2">
        <CardDescription>{label}</CardDescription>
        <CardTitle className="text-3xl font-semibold tabular-nums tracking-tight">
          {value}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-1">
        {sub ? (
          <div className="text-xs text-muted-foreground tabular-nums">{sub}</div>
        ) : null}
        {hasChange ? (
          <div
            className={cn(
              "inline-flex items-center gap-1 font-mono text-xs tabular-nums",
            )}
            style={{ color: up ? "var(--success)" : "var(--destructive)" }}
          >
            {up ? (
              <ArrowUp className="size-3" aria-hidden />
            ) : (
              <ArrowDown className="size-3" aria-hidden />
            )}
            {formatSignedPct(change)}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 mt-10 text-xl font-semibold tracking-tight">
      {children}
    </h2>
  );
}

export type StackedBarSegment = {
  label: string;
  value: number;
  color: string;
};

export function StackedBar({
  segments,
  height = 40,
}: {
  segments: StackedBarSegment[];
  height?: number;
}) {
  const total = segments.reduce((a, b) => a + b.value, 0) || 1;
  return (
    <div
      className="flex w-full overflow-hidden rounded-md"
      style={{ height }}
      role="img"
      aria-label={segments.map((s) => `${s.label}: ${s.value}%`).join(", ")}
    >
      {segments.map((s) => {
        const pct = (s.value / total) * 100;
        const showLabel = pct >= 10;
        return (
          <div
            key={s.label}
            className="flex items-center justify-center text-xs font-semibold text-white"
            style={{
              width: `${pct}%`,
              background: s.color,
              transition: "width 0.6s ease",
            }}
            title={`${s.label}: ${s.value}%`}
          >
            {showLabel ? `${s.label} ${s.value}%` : null}
          </div>
        );
      })}
    </div>
  );
}

export type LegendItem = {
  label: string;
  color: string;
  type?: "bar" | "line";
};

export function Legend({ items }: { items: LegendItem[] }) {
  return (
    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex items-center gap-2 text-xs text-muted-foreground"
        >
          {item.type === "line" ? (
            <span
              className="block h-[2px] w-4 rounded-full"
              style={{ background: item.color }}
            />
          ) : (
            <span
              className="block size-2.5 rounded-[3px]"
              style={{ background: item.color }}
            />
          )}
          {item.label}
        </div>
      ))}
    </div>
  );
}

export function DonutChart({
  data,
  colors,
  size = 160,
  innerRadius,
  outerRadius,
}: {
  data: Array<{ name: string; value: number }>;
  colors: string[];
  size?: number;
  innerRadius?: number;
  outerRadius?: number;
}) {
  const inner = innerRadius ?? Math.round(size * 0.3);
  const outer = outerRadius ?? Math.round(size * 0.45);
  return (
    <div style={{ width: size, height: size }} className="shrink-0">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={inner}
            outerRadius={outer}
            dataKey="value"
            stroke="none"
            isAnimationActive={false}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={colors[i % colors.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ViewLoading() {
  return (
    <div className="py-16 text-center text-sm text-muted-foreground">
      Loading…
    </div>
  );
}


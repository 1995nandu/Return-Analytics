"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  getFunnel,
  type FunnelResponse,
  type GlobalParams,
  type SessionFilter,
} from "@/api/endpoints";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatInt, formatPct } from "@/lib/format";
import { MetricCard, SERIES, ViewLoading } from "./_components";

const SESSION_OPTIONS: Array<{ value: SessionFilter; label: string }> = [
  { value: "all", label: "All sessions" },
  { value: "refund_items_only", label: "Sessions with refund items" },
];

export function PortalFunnel({ filters }: { filters: GlobalParams }) {
  const [sessionFilter, setSessionFilter] = useState<SessionFilter>("all");
  const [data, setData] = useState<FunnelResponse | null>(null);

  useEffect(() => {
    let cancelled = false;
    getFunnel({ ...filters, session_filter: sessionFilter }).then((res) => {
      if (!cancelled) setData(res);
    });
    return () => {
      cancelled = true;
    };
  }, [filters, sessionFilter]);

  const summary = useMemo(() => {
    if (!data?.steps.length) return null;
    const steps = data.steps;
    const started = steps[0].count;
    const submitted = steps[steps.length - 1].count;
    const completionRate = started ? (submitted / started) * 100 : 0;
    const totalAbandoned = steps.reduce((sum, s) => sum + s.abandoned_here, 0);
    return { started, submitted, completionRate, totalAbandoned };
  }, [data]);

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <Select
          value={sessionFilter}
          onValueChange={(v) => setSessionFilter(v as SessionFilter)}
        >
          <SelectTrigger className="min-w-[240px]">
            <SelectValue>
              {(v: string | null) =>
                SESSION_OPTIONS.find((o) => o.value === v)?.label ?? ""
              }
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {SESSION_OPTIONS.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {!data || !summary ? (
        <ViewLoading />
      ) : (
        <>
          <div className="mb-5 text-sm text-muted-foreground">
            {sessionFilter === "refund_items_only"
              ? `Showing only sessions with at least one refund item (${formatInt(summary.started)} sessions)`
              : "Showing all sessions"}
          </div>

          <div className="flex flex-wrap gap-4">
            <MetricCard
              label="Sessions Started"
              value={formatInt(summary.started)}
            />
            <MetricCard
              label="Returns Submitted"
              value={formatInt(summary.submitted)}
            />
            <MetricCard
              label="Completion Rate"
              value={formatPct(summary.completionRate)}
            />
            <MetricCard
              label="Total Abandoned"
              value={formatInt(summary.totalAbandoned)}
            />
          </div>

          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="text-xl font-semibold tracking-tight">
                Funnel
              </CardTitle>
            </CardHeader>
            <CardContent>
              <FunnelSteps data={data} />
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-xl font-semibold tracking-tight">
                Completion Rate Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[240px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.completion_rate_trend}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="var(--border)"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="period"
                      tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[50, 100]}
                      tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v: number) => `${v}%`}
                    />
                    <Tooltip
                      cursor={{ stroke: "var(--muted-foreground)", strokeOpacity: 0.3 }}
                      contentStyle={{
                        background: "var(--popover)",
                        border: "1px solid var(--border)",
                        borderRadius: 8,
                        fontSize: 12,
                        color: "var(--popover-foreground)",
                      }}
                      labelStyle={{ color: "var(--muted-foreground)" }}
                      formatter={(v) => [`${v}%`, "Completion Rate"]}
                    />
                    <Line
                      type="monotone"
                      dataKey="completion_rate"
                      stroke={SERIES.exchange}
                      strokeWidth={2.5}
                      dot={{ r: 4, fill: SERIES.exchange }}
                      name="Completion Rate"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}

function FunnelSteps({ data }: { data: FunnelResponse }) {
  const max = data.steps[0]?.count ?? 1;
  const highestStep = data.highest_dropoff_step;

  return (
    <div className="flex flex-col">
      {data.steps.map((step, i) => {
        const barWidth = (step.count / max) * 100;
        const prev = i > 0 ? data.steps[i - 1] : null;
        const isHighest = step.step_name === highestStep;
        return (
          <div key={step.step_name}>
            {step.dropoff_pct !== null ? (
              <div
                className="py-1.5 text-center text-xs tabular-nums"
                style={{
                  color: isHighest ? "var(--destructive)" : "var(--muted-foreground)",
                  fontWeight: isHighest ? 600 : 400,
                }}
              >
                ↓ {formatPct(step.dropoff_pct)} drop-off
                {isHighest ? " ⚠" : ""}
                {prev && prev.abandoned_here > 0 ? (
                  <span className="ml-1 text-muted-foreground">
                    · {formatInt(prev.abandoned_here)} abandoned
                  </span>
                ) : null}
              </div>
            ) : null}
            <div className="flex items-center gap-4 py-0.5">
              <div className="w-[180px] shrink-0 text-right text-sm text-foreground">
                {step.step_name}
              </div>
              <div className="relative h-9 flex-1">
                <div
                  className="flex h-full items-center rounded-md border pl-3 transition-[width] duration-700"
                  style={{
                    width: `${barWidth}%`,
                    background:
                      "color-mix(in oklab, var(--chart-2) 18%, transparent)",
                    borderColor:
                      "color-mix(in oklab, var(--chart-2) 40%, transparent)",
                  }}
                >
                  <span
                    className="text-sm font-semibold tabular-nums"
                    style={{ color: SERIES.exchange }}
                  >
                    {formatInt(step.count)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default PortalFunnel;

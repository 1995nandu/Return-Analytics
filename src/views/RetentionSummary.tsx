"use client";

import { useEffect, useState } from "react";
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  getRetentionSummary,
  type GlobalParams,
  type RetentionSummaryResponse,
} from "@/api/endpoints";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  formatCurrency,
  formatCurrencyShort,
  formatPct,
} from "@/lib/format";
import {
  Legend,
  MetricCard,
  SERIES,
  StackedBar,
  ViewLoading,
} from "./_components";

type ChartPoint = {
  period: string;
  exchange: number;
  shop_now: number;
  store_credit: number;
  exchange_pct: number;
  shop_now_pct: number;
  store_credit_pct: number;
  retained_pct: number;
  currency: string;
};

function TrendTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{
    dataKey: string;
    name: string;
    value: number;
    color: string;
    payload: ChartPoint;
  }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;
  const pctMap: Record<string, number> = {
    exchange: point.exchange_pct,
    shop_now: point.shop_now_pct,
    store_credit: point.store_credit_pct,
  };
  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 text-xs text-popover-foreground shadow-md">
      <div className="mb-1.5 text-muted-foreground">{label}</div>
      <div className="space-y-1">
        {payload.map((entry) => {
          const isLine = entry.dataKey === "retained_pct";
          const pctVal = pctMap[entry.dataKey];
          return (
            <div
              key={entry.dataKey}
              className="flex items-center gap-2 tabular-nums"
            >
              <span
                className="block size-2 shrink-0 rounded-[2px]"
                style={{ background: entry.color }}
              />
              <span className="text-muted-foreground">{entry.name}:</span>
              {isLine ? (
                <span className="font-medium">{formatPct(entry.value)}</span>
              ) : (
                <span className="font-medium">
                  {formatCurrencyShort(entry.value, point.currency)}{" "}
                  <span className="text-muted-foreground">
                    ({formatPct(pctVal)})
                  </span>
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function RetentionSummary({ filters }: { filters: GlobalParams }) {
  const [data, setData] = useState<RetentionSummaryResponse | null>(null);

  useEffect(() => {
    let cancelled = false;
    getRetentionSummary(filters).then((res) => {
      if (!cancelled) setData(res);
    });
    return () => {
      cancelled = true;
    };
  }, [filters]);

  if (!data) return <ViewLoading />;

  const {
    headline,
    key_rates,
    return_value_distribution: dist,
    retained_trend,
  } = data;
  const currency = headline.currency;

  const distSegments = [
    { label: "Exchange", value: dist.exchange_pct, color: SERIES.exchange },
    { label: "Shop Now", value: dist.shop_now_pct, color: SERIES.shopNow },
    { label: "Store Credit", value: dist.store_credit_pct, color: SERIES.storeCredit },
    { label: "Refund", value: dist.refund_pct, color: SERIES.refund },
  ];

  return (
    <div>
      {/* Metric cards */}
      <div className="flex flex-wrap gap-4">
        <MetricCard
          label="Revenue Retained"
          value={formatPct(headline.revenue_retained_pct)}
          change={
            headline.change_direction === "up"
              ? headline.change_pct
              : -headline.change_pct
          }
          changeDirection={headline.change_direction}
        />
        <MetricCard
          label="Exchange Rate"
          value={formatPct(key_rates.exchange_rate.value)}
          change={
            key_rates.exchange_rate.direction === "up"
              ? key_rates.exchange_rate.change
              : -key_rates.exchange_rate.change
          }
          changeDirection={key_rates.exchange_rate.direction}
        />
        <MetricCard
          label="Shop Now Conversion"
          value={formatPct(key_rates.shop_now_conversion.value)}
          change={
            key_rates.shop_now_conversion.direction === "up"
              ? key_rates.shop_now_conversion.change
              : -key_rates.shop_now_conversion.change
          }
          changeDirection={key_rates.shop_now_conversion.direction}
        />
        <MetricCard
          label="Store Credit Adoption"
          value={formatPct(key_rates.store_credit_adoption.value)}
          change={
            key_rates.store_credit_adoption.direction === "up"
              ? key_rates.store_credit_adoption.change
              : -key_rates.store_credit_adoption.change
          }
          changeDirection={key_rates.store_credit_adoption.direction}
        />
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="text-xl font-semibold tracking-tight">
            Return Value Distribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          <StackedBar segments={distSegments} />
          <Legend
            items={[
              { label: "Exchange", color: SERIES.exchange },
              { label: "Shop Now", color: SERIES.shopNow },
              { label: "Store Credit", color: SERIES.storeCredit },
              { label: "Refund (leaked)", color: SERIES.refund },
            ]}
          />
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-xl font-semibold tracking-tight">
            Revenue Retained Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={retained_trend} barCategoryGap="20%">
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
                  yAxisId="amount"
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => formatCurrencyShort(v, currency)}
                />
                <YAxis
                  yAxisId="pct"
                  orientation="right"
                  domain={[0, 100]}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `${v}%`}
                />
                <Tooltip
                  cursor={{ fill: "var(--muted)", opacity: 0.3 }}
                  content={<TrendTooltip />}
                />
                <Bar
                  yAxisId="amount"
                  dataKey="exchange"
                  stackId="retained"
                  fill={SERIES.exchange}
                  name="Exchange"
                />
                <Bar
                  yAxisId="amount"
                  dataKey="shop_now"
                  stackId="retained"
                  fill={SERIES.shopNow}
                  name="Shop Now"
                />
                <Bar
                  yAxisId="amount"
                  dataKey="store_credit"
                  stackId="retained"
                  fill={SERIES.storeCredit}
                  name="Store Credit"
                  radius={[4, 4, 0, 0]}
                />
                <Line
                  yAxisId="pct"
                  type="monotone"
                  dataKey="retained_pct"
                  stroke="var(--foreground)"
                  strokeWidth={2.5}
                  dot={{
                    r: 4,
                    fill: "var(--background)",
                    stroke: "var(--foreground)",
                    strokeWidth: 2,
                  }}
                  name="Revenue Retained %"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <Legend
            items={[
              { label: "Exchange", color: SERIES.exchange },
              { label: "Shop Now", color: SERIES.shopNow },
              { label: "Store Credit", color: SERIES.storeCredit },
              { label: "Revenue Retained %", color: "var(--foreground)", type: "line" },
            ]}
          />
        </CardContent>
      </Card>
    </div>
  );
}

export default RetentionSummary;

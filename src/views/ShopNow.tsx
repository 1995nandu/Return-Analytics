"use client";

import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  getShopNow,
  type GlobalParams,
  type ShopNowResponse,
} from "@/api/endpoints";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  formatCurrency,
  formatInt,
  formatPct,
  formatPctWithCount,
} from "@/lib/format";
import {
  DonutChart,
  Legend,
  MetricCard,
  SERIES,
  ViewLoading,
} from "./_components";

type BonusRangePoint = {
  range: string;
  total: number;
  offer_pct: number;
  offer_count: number;
  completion_pct: number;
  completion_count: number;
};

function BonusRangeTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{
    dataKey: string;
    value: number;
    color: string;
    payload: BonusRangePoint;
  }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;
  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 text-xs text-popover-foreground shadow-md">
      <div className="mb-1.5 text-muted-foreground">{label}</div>
      <div className="space-y-1">
        {payload.map((entry) => {
          const isOffer = entry.dataKey === "offer_pct";
          const name = isOffer
            ? "Shop now offer conversion"
            : "Purchase completion";
          const numerator = isOffer ? p.offer_count : p.completion_count;
          const denominator = isOffer ? p.total : p.offer_count;
          return (
            <div
              key={entry.dataKey}
              className="flex items-center gap-2 tabular-nums"
            >
              <span
                className="block size-2 shrink-0 rounded-[2px]"
                style={{ background: entry.color }}
              />
              <span className="text-muted-foreground">{name}:</span>
              <span className="font-medium">
                {formatPct(entry.value)}{" "}
                <span className="text-muted-foreground">
                  ({formatInt(numerator)}/{formatInt(denominator)})
                </span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ShopNow({ filters }: { filters: GlobalParams }) {
  const [data, setData] = useState<ShopNowResponse | null>(null);

  useEffect(() => {
    let cancelled = false;
    getShopNow(filters).then((res) => {
      if (!cancelled) setData(res);
    });
    return () => {
      cancelled = true;
    };
  }, [filters]);

  if (!data) return <ViewLoading />;

  const { shop_now_offer: offer, purchase_completion: pc } = data;
  const currency = pc.currency;

  return (
    <div>
      <div className="flex flex-wrap items-stretch gap-6">
        <Card className="flex-1 min-w-[360px]">
          <CardHeader>
            <CardTitle className="text-xl font-semibold tracking-tight">
              Offer Hit Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-center gap-8">
              <div className="relative shrink-0">
                <DonutChart
                  size={200}
                  data={[
                    { name: "Shop Now", value: offer.clicked_shop_now },
                    { name: "Skipped", value: offer.skipped },
                  ]}
                  colors={[SERIES.shopNow, "var(--muted)"]}
                />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span
                    className="text-4xl font-semibold tabular-nums tracking-tight"
                    style={{ color: SERIES.shopNow }}
                  >
                    {formatPct(offer.clicked_shop_now_pct)}
                  </span>
                </div>
              </div>
              <div className="flex-1 min-w-[200px]">
                <h3 className="text-lg font-semibold tabular-nums">
                  {formatInt(offer.clicked_shop_now)}
                  <span className="text-muted-foreground">
                    /{formatInt(offer.total_seen)}
                  </span>
                </h3>
                <div className="mt-1 text-sm text-muted-foreground">
                  clicked Shop Now
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex w-full flex-col gap-4 sm:w-[280px]">
          <MetricCard
            label="Completion Rate"
            value={formatPct(pc.completion_rate)}
            sub={`${formatInt(pc.completed_purchase)} of ${formatInt(pc.clicked_shop_now)} completed`}
          />
          <MetricCard
            label="Avg Purchase"
            value={formatCurrency(pc.avg_purchase_amount, currency)}
          />
          <MetricCard
            label="Avg Refund Amount"
            value={formatCurrency(pc.avg_refund_amount, currency)}
          />
        </div>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-xl font-semibold tracking-tight">
            Bonus Effectiveness
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Segment</TableHead>
                <TableHead className="text-right">Shop Now Offer Conversion</TableHead>
                <TableHead className="text-right">Purchase Completion</TableHead>
                <TableHead className="text-right">Avg Purchase</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.bonus_effectiveness.map((b) => (
                <TableRow key={b.segment}>
                  <TableCell className="font-medium">
                    {b.segment} ({formatInt(b.total)})
                  </TableCell>
                  <TableCell
                    className="text-right font-mono tabular-nums"
                    style={{ color: SERIES.shopNow }}
                  >
                    {formatPctWithCount(b.offer_conversion_pct, b.offer_conversion_count)}
                  </TableCell>
                  <TableCell className="text-right font-mono tabular-nums">
                    {formatPctWithCount(b.purchase_completion_pct, b.purchase_completion_count)}
                  </TableCell>
                  <TableCell className="text-right font-mono tabular-nums">
                    {formatCurrency(b.avg_purchase_amount, b.currency)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-xl font-semibold tracking-tight">
            Breakdown by effective bonus %
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Effective bonus = bonus amount shown ÷ refund amount
          </p>
        </CardHeader>
        <CardContent>
          <Legend
            items={[
              { label: "Shop now offer conversion", color: SERIES.shopNow },
              { label: "Purchase completion", color: SERIES.exchange },
            ]}
          />
          <div className="mt-4 h-[360px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data.effective_bonus_range_breakdown.map((b) => ({
                  range: b.range,
                  total: b.total,
                  offer_pct: b.offer_conversion_pct,
                  offer_count: b.offer_conversion_count,
                  completion_pct: b.purchase_completion_pct,
                  completion_count: b.purchase_completion_count,
                }))}
                barCategoryGap="25%"
                barGap={6}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--border)"
                  vertical={false}
                />
                <XAxis
                  dataKey="range"
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  ticks={[0, 25, 50, 75, 100]}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `${v}%`}
                />
                <Tooltip
                  cursor={{ fill: "var(--muted)", opacity: 0.3 }}
                  content={<BonusRangeTooltip />}
                />
                <Bar
                  dataKey="offer_pct"
                  fill={SERIES.shopNow}
                  name="Shop now offer conversion"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="completion_pct"
                  fill={SERIES.exchange}
                  name="Purchase completion"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default ShopNow;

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
  getRefundMethod,
  type GlobalParams,
  type RefundMethodResponse,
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
import { formatCurrency, formatInt, formatPct } from "@/lib/format";
import { DonutChart, SERIES, ViewLoading } from "./_components";

type AdoptionRangePoint = {
  range: string;
  total: number;
  adoption_rate_pct: number;
  adoption_count: number;
};

function AdoptionRangeTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{
    value: number;
    color: string;
    payload: AdoptionRangePoint;
  }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  const entry = payload[0];
  const p = entry.payload;
  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 text-xs text-popover-foreground shadow-md">
      <div className="mb-1.5 text-muted-foreground">{label}</div>
      <div className="flex items-center gap-2 tabular-nums">
        <span
          className="block size-2 shrink-0 rounded-[2px]"
          style={{ background: entry.color }}
        />
        <span className="text-muted-foreground">Adoption rate:</span>
        <span className="font-medium">
          {formatPct(entry.value)}{" "}
          <span className="text-muted-foreground">
            ({formatInt(p.adoption_count)}/{formatInt(p.total)})
          </span>
        </span>
      </div>
    </div>
  );
}

export function RefundMethod({ filters }: { filters: GlobalParams }) {
  const [data, setData] = useState<RefundMethodResponse | null>(null);

  useEffect(() => {
    let cancelled = false;
    getRefundMethod(filters).then((res) => {
      if (!cancelled) setData(res);
    });
    return () => {
      cancelled = true;
    };
  }, [filters]);

  if (!data) return <ViewLoading />;

  const { refund_method_split: split } = data;

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold tracking-tight">
            Refund Method Split
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-center gap-8">
            <DonutChart
              data={[
                { name: "Store Credit", value: split.store_credit_count },
                { name: "Original Payment", value: split.original_payment_count },
              ]}
              colors={[SERIES.storeCredit, "var(--muted)"]}
            />
            <div className="flex-1 min-w-[240px]">
              <div className="mb-2 text-sm text-muted-foreground">
                {formatInt(split.total_eligible)} customers chose a refund method
              </div>
              <div className="flex flex-wrap gap-8">
                <div>
                  <div
                    className="text-3xl font-semibold tabular-nums"
                    style={{ color: SERIES.storeCredit }}
                  >
                    {formatPct(split.store_credit_pct)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Store Credit ({formatInt(split.store_credit_count)})
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-semibold tabular-nums text-muted-foreground">
                    {formatPct(split.original_payment_pct)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Original Payment ({formatInt(split.original_payment_count)})
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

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
                <TableHead className="text-right">Adoption Rate</TableHead>
                <TableHead className="text-right">Avg Store Credit</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.bonus_effectiveness.map((b) => (
                <TableRow key={b.segment}>
                  <TableCell className="font-medium">{b.segment}</TableCell>
                  <TableCell
                    className="text-right font-mono tabular-nums"
                    style={{ color: SERIES.storeCredit }}
                  >
                    {formatPct(b.adoption_rate)}
                  </TableCell>
                  <TableCell className="text-right font-mono tabular-nums">
                    {formatCurrency(b.avg_store_credit_amount, b.currency)}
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
          <div className="h-[360px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data.effective_bonus_range_breakdown}
                barCategoryGap="35%"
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
                  content={<AdoptionRangeTooltip />}
                />
                <Bar
                  dataKey="adoption_rate_pct"
                  fill={SERIES.storeCredit}
                  name="Adoption rate"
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

export default RefundMethod;

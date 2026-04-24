"use client";

import { useEffect, useMemo, useState } from "react";

import {
  getFilters,
  type FiltersResponse,
  type GlobalParams,
  type TimeRange,
} from "@/api/endpoints";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PortalFunnel } from "@/views/PortalFunnel";
import { RefundMethod } from "@/views/RefundMethod";
import { RetentionSummary } from "@/views/RetentionSummary";
import { ShopNow } from "@/views/ShopNow";

const TIME_OPTIONS: Array<{ value: TimeRange; label: string }> = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "quarter", label: "This quarter" },
];

const ALL_MERCHANTS = "__all__";

export default function PortalAnalyticsPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>("30d");
  const [merchantId, setMerchantId] = useState<string>(ALL_MERCHANTS);
  const [merchants, setMerchants] = useState<FiltersResponse["merchants"]>([]);

  // Fetch available merchants on mount and whenever global filters change.
  useEffect(() => {
    let cancelled = false;
    const params: GlobalParams = {
      time_range: timeRange,
      ...(merchantId !== ALL_MERCHANTS ? { merchant_id: merchantId } : {}),
    };
    getFilters(params).then((res) => {
      if (!cancelled) setMerchants(res.merchants);
    });
    return () => {
      cancelled = true;
    };
  }, [timeRange, merchantId]);

  const filters = useMemo<GlobalParams>(
    () => ({
      time_range: timeRange,
      ...(merchantId !== ALL_MERCHANTS ? { merchant_id: merchantId } : {}),
    }),
    [timeRange, merchantId],
  );

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Richpanel Internal
        </div>
        <h1 className="mb-6 text-3xl font-semibold tracking-tight">
          Portal Analytics
        </h1>

        {/* Global filters */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <Select
            value={timeRange}
            onValueChange={(v) => setTimeRange(v as TimeRange)}
          >
            <SelectTrigger className="min-w-[160px]">
              <SelectValue>
                {(v: string | null) =>
                  TIME_OPTIONS.find((o) => o.value === v)?.label ?? ""
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {TIME_OPTIONS.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={merchantId}
            onValueChange={(v) => {
              if (v !== null) setMerchantId(v);
            }}
          >
            <SelectTrigger className="min-w-[180px]">
              <SelectValue>
                {(v: string | null) =>
                  v === ALL_MERCHANTS || v === null
                    ? "All merchants"
                    : merchants.find((m) => m.id === v)?.name ?? v
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL_MERCHANTS}>All merchants</SelectItem>
              {merchants.map((m) => (
                <SelectItem key={m.id} value={m.id}>
                  {m.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="summary">
          <TabsList variant="line" className="mb-6 border-b border-border">
            <TabsTrigger value="summary">Revenue Retention</TabsTrigger>
            <TabsTrigger value="funnel">Portal Funnel</TabsTrigger>
            <TabsTrigger value="shopnow">Shop Now</TabsTrigger>
            <TabsTrigger value="refund">Refund Method</TabsTrigger>
          </TabsList>
          <TabsContent value="summary">
            <RetentionSummary filters={filters} />
          </TabsContent>
          <TabsContent value="funnel">
            <PortalFunnel filters={filters} />
          </TabsContent>
          <TabsContent value="shopnow">
            <ShopNow filters={filters} />
          </TabsContent>
          <TabsContent value="refund">
            <RefundMethod filters={filters} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

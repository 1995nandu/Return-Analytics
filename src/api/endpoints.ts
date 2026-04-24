import {
  MOCK_FUNNEL_ALL,
  MOCK_FUNNEL_REFUND,
  MOCK_MERCHANTS,
  MOCK_REFUND_METHOD,
  MOCK_RETENTION_SUMMARY,
  MOCK_SHOP_NOW,
} from "./mock-data";

// ----- Shared types -----

export type TimeRange = "7d" | "30d" | "quarter";
export type SessionFilter = "all" | "refund_items_only";
export type Direction = "up" | "down";
export type BonusType = "percentage" | "fixed";

export type GlobalParams = {
  time_range?: TimeRange;
  merchant_id?: string;
};

// ----- Endpoint 1: Retention summary -----

export type RetentionSummaryResponse = {
  headline: {
    revenue_retained_pct: number;
    revenue_retained_amount: number;
    total_return_value: number;
    currency: string;
    change_pct: number;
    change_direction: Direction;
  };
  key_rates: {
    exchange_rate: { value: number; change: number; direction: Direction };
    shop_now_conversion: { value: number; change: number; direction: Direction };
    store_credit_adoption: { value: number; change: number; direction: Direction };
  };
  return_value_distribution: {
    exchange_pct: number;
    shop_now_pct: number;
    store_credit_pct: number;
    refund_pct: number;
  };
  retained_trend: Array<{
    period: string;
    exchange: number;
    shop_now: number;
    store_credit: number;
    exchange_pct: number;
    shop_now_pct: number;
    store_credit_pct: number;
    retained_pct: number;
    currency: string;
  }>;
};

// ----- Endpoint 2: Portal funnel -----

export type FunnelParams = GlobalParams & { session_filter?: SessionFilter };

export type FunnelResponse = {
  steps: Array<{
    step_name: string;
    count: number;
    dropoff_pct: number | null;
    abandoned_here: number;
  }>;
  highest_dropoff_step: string;
  completion_rate_trend: Array<{ period: string; completion_rate: number }>;
};

// ----- Endpoint 3: Shop now -----

export type ShopNowParams = GlobalParams;

export type ShopNowResponse = {
  shop_now_offer: {
    total_seen: number;
    clicked_shop_now: number;
    clicked_shop_now_pct: number;
    skipped: number;
    skipped_pct: number;
  };
  purchase_completion: {
    clicked_shop_now: number;
    completed_purchase: number;
    completion_rate: number;
    abandoned_browsing: number;
    avg_purchase_amount: number;
    avg_refund_amount: number;
    currency: string;
  };
  bonus_effectiveness: Array<{
    segment: string;
    total: number;
    offer_conversion_pct: number;
    offer_conversion_count: number;
    purchase_completion_pct: number;
    purchase_completion_count: number;
    avg_purchase_amount: number;
    currency: string;
  }>;
  effective_bonus_range_breakdown: Array<{
    range: string;
    total: number;
    offer_conversion_pct: number;
    offer_conversion_count: number;
    purchase_completion_pct: number;
    purchase_completion_count: number;
  }>;
};

// ----- Endpoint 4: Refund method -----

export type RefundMethodParams = GlobalParams;

export type RefundMethodResponse = {
  refund_method_split: {
    total_eligible: number;
    store_credit_count: number;
    store_credit_pct: number;
    original_payment_count: number;
    original_payment_pct: number;
  };
  bonus_effectiveness: Array<{
    segment: string;
    adoption_rate: number;
    avg_store_credit_amount: number;
    currency: string;
  }>;
  effective_bonus_range_breakdown: Array<{
    range: string;
    total: number;
    adoption_rate_pct: number;
    adoption_count: number;
  }>;
};

// ----- Endpoint 5: Filters -----

export type FiltersResponse = {
  merchants: Array<{ id: string; name: string }>;
};

// ----- Endpoint functions (mock-backed; swap for fetch later) -----

const simulate = <T,>(data: T): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(data), 150));

export async function getRetentionSummary(
  _params: GlobalParams = {},
): Promise<RetentionSummaryResponse> {
  void _params;
  return simulate(MOCK_RETENTION_SUMMARY);
}

export async function getFunnel(params: FunnelParams = {}): Promise<FunnelResponse> {
  const filter = params.session_filter ?? "all";
  return simulate(filter === "refund_items_only" ? MOCK_FUNNEL_REFUND : MOCK_FUNNEL_ALL);
}

export async function getShopNow(_params: ShopNowParams = {}): Promise<ShopNowResponse> {
  void _params;
  return simulate(MOCK_SHOP_NOW);
}

export async function getRefundMethod(
  _params: RefundMethodParams = {},
): Promise<RefundMethodResponse> {
  void _params;
  return simulate(MOCK_REFUND_METHOD);
}

export async function getFilters(_params: GlobalParams = {}): Promise<FiltersResponse> {
  void _params;
  return simulate(MOCK_MERCHANTS);
}

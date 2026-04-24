import type {
  FiltersResponse,
  FunnelResponse,
  RefundMethodResponse,
  RetentionSummaryResponse,
  ShopNowResponse,
} from "./endpoints";

const MERCHANT_BASE = Array.from({ length: 25 }, (_, i) => {
  const letter = String.fromCharCode(65 + i); // A..Y
  return { id: `merchant_${letter.toLowerCase()}`, name: `Merchant ${letter}` };
});

export const MOCK_MERCHANTS: FiltersResponse = { merchants: MERCHANT_BASE };

export const MOCK_RETENTION_SUMMARY: RetentionSummaryResponse = {
  headline: {
    revenue_retained_pct: 62.4,
    revenue_retained_amount: 485200,
    total_return_value: 777560,
    currency: "INR",
    change_pct: 3.2,
    change_direction: "up",
  },
  key_rates: {
    exchange_rate: { value: 42, change: 2.1, direction: "up" },
    shop_now_conversion: { value: 35, change: -1.4, direction: "down" },
    store_credit_adoption: { value: 58, change: 5.0, direction: "up" },
  },
  return_value_distribution: {
    exchange_pct: 38,
    shop_now_pct: 14,
    store_credit_pct: 26,
    refund_pct: 22,
  },
  retained_trend: [
    { period: "W1", exchange: 140000, shop_now: 42000, store_credit: 98000, exchange_pct: 26.9, shop_now_pct: 8.1, store_credit_pct: 18.8, retained_pct: 53.8, currency: "INR" },
    { period: "W2", exchange: 148000, shop_now: 50000, store_credit: 112000, exchange_pct: 27.4, shop_now_pct: 9.3, store_credit_pct: 20.7, retained_pct: 57.4, currency: "INR" },
    { period: "W3", exchange: 168000, shop_now: 52000, store_credit: 130000, exchange_pct: 30.0, shop_now_pct: 9.3, store_credit_pct: 23.2, retained_pct: 62.5, currency: "INR" },
    { period: "W4", exchange: 170000, shop_now: 40000, store_credit: 130000, exchange_pct: 29.3, shop_now_pct: 6.9, store_credit_pct: 22.4, retained_pct: 58.6, currency: "INR" },
    { period: "W5", exchange: 185000, shop_now: 65000, store_credit: 140000, exchange_pct: 30.8, shop_now_pct: 10.8, store_credit_pct: 23.3, retained_pct: 65.0, currency: "INR" },
    { period: "W6", exchange: 200000, shop_now: 72000, store_credit: 148000, exchange_pct: 32.8, shop_now_pct: 11.8, store_credit_pct: 24.3, retained_pct: 68.9, currency: "INR" },
    { period: "W7", exchange: 210000, shop_now: 80000, store_credit: 195000, exchange_pct: 33.9, shop_now_pct: 12.9, store_credit_pct: 31.5, retained_pct: 78.2, currency: "INR" },
  ],
};

export const MOCK_FUNNEL_ALL: FunnelResponse = {
  steps: [
    { step_name: "Portal Opened", count: 1240, dropoff_pct: null, abandoned_here: 82 },
    { step_name: "Order Lookup", count: 1140, dropoff_pct: 8.1, abandoned_here: 45 },
    { step_name: "Continue with Return", count: 1000, dropoff_pct: 12.3, abandoned_here: 50 },
    { step_name: "Review Page", count: 950, dropoff_pct: 5.0, abandoned_here: 12 },
    { step_name: "Return Submitted", count: 938, dropoff_pct: 1.3, abandoned_here: 0 },
  ],
  highest_dropoff_step: "Continue with Return",
  completion_rate_trend: [
    { period: "W1", completion_rate: 70.2 },
    { period: "W2", completion_rate: 71.5 },
    { period: "W3", completion_rate: 72.8 },
    { period: "W4", completion_rate: 73.1 },
    { period: "W5", completion_rate: 74.0 },
    { period: "W6", completion_rate: 75.2 },
    { period: "W7", completion_rate: 75.6 },
  ],
};

export const MOCK_FUNNEL_REFUND: FunnelResponse = {
  steps: [
    { step_name: "Portal Opened", count: 810, dropoff_pct: null, abandoned_here: 48 },
    { step_name: "Order Lookup", count: 750, dropoff_pct: 7.4, abandoned_here: 32 },
    { step_name: "Continue with Return", count: 650, dropoff_pct: 13.3, abandoned_here: 30 },
    { step_name: "Shop Now Interstitial", count: 620, dropoff_pct: 4.6, abandoned_here: 20 },
    { step_name: "Review Page", count: 600, dropoff_pct: 3.2, abandoned_here: 10 },
    { step_name: "Return Submitted", count: 590, dropoff_pct: 1.7, abandoned_here: 0 },
  ],
  highest_dropoff_step: "Continue with Return",
  completion_rate_trend: [
    { period: "W1", completion_rate: 64.8 },
    { period: "W2", completion_rate: 65.3 },
    { period: "W3", completion_rate: 67.1 },
    { period: "W4", completion_rate: 66.5 },
    { period: "W5", completion_rate: 68.9 },
    { period: "W6", completion_rate: 70.4 },
    { period: "W7", completion_rate: 72.8 },
  ],
};

export const MOCK_SHOP_NOW: ShopNowResponse = {
  shop_now_offer: {
    total_seen: 620,
    clicked_shop_now: 217,
    clicked_shop_now_pct: 35,
    skipped: 403,
    skipped_pct: 65,
  },
  purchase_completion: {
    clicked_shop_now: 217,
    completed_purchase: 168,
    completion_rate: 77.4,
    abandoned_browsing: 49,
    avg_purchase_amount: 1450,
    avg_refund_amount: 1200,
    currency: "INR",
  },
  bonus_effectiveness: [
    { segment: "Bonus shown", total: 400, offer_conversion_pct: 42, offer_conversion_count: 168, purchase_completion_pct: 80, purchase_completion_count: 134, avg_purchase_amount: 1580, currency: "INR" },
    { segment: "No bonus", total: 220, offer_conversion_pct: 24, offer_conversion_count: 53, purchase_completion_pct: 71, purchase_completion_count: 38, avg_purchase_amount: 980, currency: "INR" },
  ],
  effective_bonus_range_breakdown: [
    { range: "1–10%", total: 120, offer_conversion_pct: 38, offer_conversion_count: 46, purchase_completion_pct: 75, purchase_completion_count: 35 },
    { range: "10–20%", total: 160, offer_conversion_pct: 44, offer_conversion_count: 70, purchase_completion_pct: 82, purchase_completion_count: 57 },
    { range: "20%+", total: 120, offer_conversion_pct: 51, offer_conversion_count: 61, purchase_completion_pct: 85, purchase_completion_count: 52 },
  ],
};

export const MOCK_REFUND_METHOD: RefundMethodResponse = {
  refund_method_split: {
    total_eligible: 403,
    store_credit_count: 234,
    store_credit_pct: 58,
    original_payment_count: 169,
    original_payment_pct: 42,
  },
  bonus_effectiveness: [
    { segment: "Bonus shown", adoption_rate: 68, avg_store_credit_amount: 1450, currency: "INR" },
    { segment: "No bonus", adoption_rate: 39, avg_store_credit_amount: 820, currency: "INR" },
  ],
  effective_bonus_range_breakdown: [
    { range: "1–10%", total: 40, adoption_rate_pct: 52, adoption_count: 21 },
    { range: "10–20%", total: 80, adoption_rate_pct: 68, adoption_count: 54 },
    { range: "20%+", total: 60, adoption_rate_pct: 78, adoption_count: 47 },
  ],
};

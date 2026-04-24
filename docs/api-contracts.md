# Portal Analytics — API Contracts

This document is the source of truth for the analytics API that powers the
Portal Analytics dashboard (`/portal-analytics`). Five endpoints — one per
dashboard view plus a filters endpoint. The TypeScript types in
[`src/api/endpoints.ts`](../src/api/endpoints.ts) mirror these shapes exactly;
if this doc and that file ever disagree, the file wins.

---

## Global Parameters

Sent with every request unless noted:

| Parameter | Type | Required | Values | Default |
|---|---|---|---|---|
| `time_range` | string | yes | `7d`, `30d`, `quarter` | `30d` |
| `merchant_id` | string | no | specific merchant ID, or omit for all merchants | all merchants |

---

## Endpoint 1: Revenue Retention Summary

**GET** `/analytics/retention-summary`

**Parameters:** Global only (`time_range`, `merchant_id`)

**Response:**

```json
{
  "headline": {
    "revenue_retained_pct": 62.4,
    "revenue_retained_amount": 485200,
    "total_return_value": 777560,
    "currency": "INR",
    "change_pct": 3.2,
    "change_direction": "up"
  },
  "key_rates": {
    "exchange_rate":        { "value": 42, "change": 2.1, "direction": "up" },
    "shop_now_conversion":  { "value": 35, "change": -1.4, "direction": "down" },
    "store_credit_adoption":{ "value": 58, "change": 5.0, "direction": "up" }
  },
  "return_value_distribution": {
    "exchange_pct": 38,
    "shop_now_pct": 14,
    "store_credit_pct": 26,
    "refund_pct": 22
  },
  "retained_trend": [
    {
      "period": "W1",
      "exchange": 140000,
      "shop_now": 42000,
      "store_credit": 98000,
      "exchange_pct": 26.9,
      "shop_now_pct": 8.1,
      "store_credit_pct": 18.8,
      "retained_pct": 53.8,
      "currency": "INR"
    }
    // … one entry per period
  ]
}
```

**Notes**
- `retained_trend` entries are ordered chronologically. Each entry includes both
  absolute amounts (for the stacked bar chart) and percentages of total return
  value (for the tooltip and the overlaid retained-% line).
- `exchange_pct` + `shop_now_pct` + `store_credit_pct` sum to `retained_pct`.
- `period` label format depends on `time_range`: days for `7d`, weeks for `30d`,
  months for `quarter`.
- `change_pct` / `change` compare the selected range to the immediately
  preceding period of the same length.

---

## Endpoint 2: Portal Funnel

**GET** `/analytics/funnel`

**Parameters:**

| Parameter | Type | Required | Values | Default |
|---|---|---|---|---|
| `session_filter` | string | no | `all`, `refund_items_only` | `all` |

Plus global parameters.

**Response:**

```json
{
  "steps": [
    { "step_name": "Portal Opened",         "count": 1240, "dropoff_pct": null, "abandoned_here": 82 },
    { "step_name": "Order Lookup",          "count": 1140, "dropoff_pct": 8.1,  "abandoned_here": 45 },
    { "step_name": "Continue with Return",  "count": 1000, "dropoff_pct": 12.3, "abandoned_here": 50 },
    { "step_name": "Review Page",           "count": 950,  "dropoff_pct": 5.0,  "abandoned_here": 12 },
    { "step_name": "Return Submitted",      "count": 938,  "dropoff_pct": 1.3,  "abandoned_here": 0 }
  ],
  "highest_dropoff_step": "Continue with Return",
  "completion_rate_trend": [
    { "period": "W1", "completion_rate": 70.2 },
    { "period": "W2", "completion_rate": 71.5 }
    // …
  ]
}
```

**Notes**
- When `session_filter=all`, the Shop Now Interstitial step is **excluded**
  (it doesn't apply to all sessions). Funnel goes directly from
  "Continue with Return" to "Review Page".
- When `session_filter=refund_items_only`, the entire funnel is filtered to
  sessions with at least one refund item. The "Shop Now Interstitial" step is
  included between "Continue with Return" and "Review Page". All counts —
  including Portal Opened, Order Lookup, etc. — reflect only refund-item
  sessions. Counts never rise step-to-step.
- `completion_rate_trend` reflects the same session filter.
- The frontend derives summary cards (sessions started, returns submitted,
  completion rate, total abandoned) from the `steps` array — no need to return
  these separately.
- `dropoff_pct` is `null` for the first step. For all others:
  `(prev_count − this_count) / prev_count × 100`.

---

## Endpoint 3: Shop Now Performance

**GET** `/analytics/shop-now`

**Parameters:** Global only (`time_range`, `merchant_id`)

**Response:**

```json
{
  "shop_now_offer": {
    "total_seen": 620,
    "clicked_shop_now": 217,
    "clicked_shop_now_pct": 35,
    "skipped": 403,
    "skipped_pct": 65
  },
  "purchase_completion": {
    "clicked_shop_now": 217,
    "completed_purchase": 168,
    "completion_rate": 77.4,
    "abandoned_browsing": 49,
    "avg_purchase_amount": 1450,
    "avg_refund_amount": 1200,
    "currency": "INR"
  },
  "bonus_effectiveness": [
    {
      "segment": "Bonus shown",
      "total": 400,
      "offer_conversion_pct": 42,
      "offer_conversion_count": 168,
      "purchase_completion_pct": 80,
      "purchase_completion_count": 134,
      "avg_purchase_amount": 1580,
      "currency": "INR"
    },
    {
      "segment": "No bonus",
      "total": 220,
      "offer_conversion_pct": 24,
      "offer_conversion_count": 53,
      "purchase_completion_pct": 71,
      "purchase_completion_count": 38,
      "avg_purchase_amount": 980,
      "currency": "INR"
    }
  ],
  "effective_bonus_range_breakdown": [
    {
      "range": "1–10%",
      "total": 120,
      "offer_conversion_pct": 38,
      "offer_conversion_count": 46,
      "purchase_completion_pct": 75,
      "purchase_completion_count": 35
    },
    {
      "range": "10–20%",
      "total": 160,
      "offer_conversion_pct": 44,
      "offer_conversion_count": 70,
      "purchase_completion_pct": 82,
      "purchase_completion_count": 57
    },
    {
      "range": "20%+",
      "total": 120,
      "offer_conversion_pct": 51,
      "offer_conversion_count": 61,
      "purchase_completion_pct": 85,
      "purchase_completion_count": 52
    }
  ]
}
```

**Notes**
- `effective_bonus_range_breakdown` only includes sessions where a bonus was
  shown. The ranges use **effective bonus percentage**, calculated as
  `(bonus amount shown ÷ refund amount) × 100`. This normalizes
  percentage-configured and fixed-amount-configured bonuses into one comparable
  scale.
- Both `bonus_effectiveness` and `effective_bonus_range_breakdown` include the
  percentage and the absolute count for each metric; the count represents
  sample size for statistical-confidence assessment.

---

## Endpoint 4: Refund Method Selection

**GET** `/analytics/refund-method`

**Parameters:** Global only (`time_range`, `merchant_id`)

**Response:**

```json
{
  "refund_method_split": {
    "total_eligible": 403,
    "store_credit_count": 234,
    "store_credit_pct": 58,
    "original_payment_count": 169,
    "original_payment_pct": 42
  },
  "bonus_effectiveness": [
    { "segment": "Bonus shown", "adoption_rate": 68, "avg_store_credit_amount": 1450, "currency": "INR" },
    { "segment": "No bonus",    "adoption_rate": 39, "avg_store_credit_amount": 820,  "currency": "INR" }
  ],
  "effective_bonus_range_breakdown": [
    { "range": "1–10%",  "total": 40, "adoption_rate_pct": 52, "adoption_count": 21 },
    { "range": "10–20%", "total": 80, "adoption_rate_pct": 68, "adoption_count": 54 },
    { "range": "20%+",   "total": 60, "adoption_rate_pct": 78, "adoption_count": 47 }
  ]
}
```

**Notes**
- `effective_bonus_range_breakdown` only includes sessions where a bonus was
  shown. Ranges use **effective bonus percentage** — same definition as
  endpoint 3: `(bonus amount shown ÷ refund amount) × 100`. This normalizes
  percentage-configured and fixed-amount-configured bonuses into one
  comparable scale.
- `adoption_rate_pct` is the share of that range's sessions where the customer
  chose store credit.
- `adoption_count` is the absolute count, shown alongside the percentage to
  convey sample size / statistical confidence.

---

## Endpoint 5: Available Filters

**GET** `/analytics/filters`

**Parameters:** Global only (`time_range`, `merchant_id`)

The frontend calls this on page load and whenever global filters change, to
populate the merchant dropdown.

**Response:**

```json
{
  "merchants": [
    { "id": "merchant_a", "name": "Merchant A" },
    { "id": "merchant_b", "name": "Merchant B" }
  ]
}
```

**Notes**
- Returns only merchants that have at least one return in the selected
  `time_range`.

---

## General Notes

**Currency.** All monetary values include a `currency` field. Don't assume a
single currency — the frontend reads the field from each record.

**Empty states.** When filters result in no data, return the same response
structure with zero values and empty arrays. Don't return errors for valid
filters with no data.

**Percentages.** All percentage values are numbers (e.g., `62.4`, not
`"62.4%"`). The frontend handles display formatting.

**Period comparison.** `change` values compare the selected `time_range` to
the immediately preceding period of equal length. `30d` vs previous 30 days,
`7d` vs previous 7 days, `quarter` vs previous quarter.

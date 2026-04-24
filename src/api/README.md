# `src/api/` — Data layer

Everything the dashboard needs from the backend goes through this folder.
There are two files:

- **`endpoints.ts`** — the typed response shapes and the five async functions
  the UI calls (`getRetentionSummary`, `getFunnel`, `getShopNow`,
  `getRefundMethod`, `getFilters`). These types are the canonical contract.
- **`mock-data.ts`** — hard-coded sample responses so the dashboard renders
  without a backend. Only imported by `endpoints.ts`.

The full API contract lives in
[`docs/api-contracts.md`](../../docs/api-contracts.md). Hand that file to
whoever builds the backend.

---

## Swapping mock → real API

When the backend is ready, each endpoint function in `endpoints.ts` becomes a
one-line change. For example, `getShopNow` today looks like this:

```ts
export async function getShopNow(_params: ShopNowParams = {}): Promise<ShopNowResponse> {
  void _params;
  return simulate(MOCK_SHOP_NOW);
}
```

Replace with:

```ts
export async function getShopNow(params: ShopNowParams = {}): Promise<ShopNowResponse> {
  const query = new URLSearchParams();
  if (params.time_range) query.set("time_range", params.time_range);
  if (params.merchant_id) query.set("merchant_id", params.merchant_id);
  const res = await fetch(`/api/analytics/shop-now?${query.toString()}`);
  if (!res.ok) throw new Error(`Failed to load shop-now analytics: ${res.status}`);
  return res.json() as Promise<ShopNowResponse>;
}
```

Do the same for the four other functions. When all five are swapped:

1. Delete `src/api/mock-data.ts`.
2. Remove the `MOCK_*` imports and the `simulate()` helper at the top of
   `endpoints.ts`.

The views don't change. They call the same function names with the same
params and get responses of the same shape.

---

## What the backend should produce

See [`docs/api-contracts.md`](../../docs/api-contracts.md) for endpoint paths,
parameter names, and response examples. If that doc ever drifts from the
`*Response` types in `endpoints.ts`, the TypeScript types are authoritative —
the frontend consumes those, not the doc.

---

## Base URL, auth, errors

Not decided yet. When they are, add the base URL handling inside the
endpoint functions (probably as a single `API_BASE` constant) and any auth
headers on the `fetch()` call. Keep that logic in this folder so the views
stay unaware.

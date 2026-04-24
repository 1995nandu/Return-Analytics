const CURRENCY_SYMBOLS: Record<string, string> = {
  INR: "₹",
  USD: "$",
  EUR: "€",
  GBP: "£",
};

export function currencySymbol(code: string): string {
  return CURRENCY_SYMBOLS[code] ?? `${code} `;
}

export function formatCurrency(amount: number, currency: string): string {
  const locale = currency === "INR" ? "en-IN" : "en-US";
  return `${currencySymbol(currency)}${Math.round(amount).toLocaleString(locale)}`;
}

export function formatCurrencyShort(amount: number, currency: string): string {
  const sym = currencySymbol(currency);
  if (Math.abs(amount) >= 10_000_000) return `${sym}${(amount / 10_000_000).toFixed(1)}Cr`;
  if (Math.abs(amount) >= 100_000) return `${sym}${(amount / 100_000).toFixed(1)}L`;
  if (Math.abs(amount) >= 1000) return `${sym}${(amount / 1000).toFixed(0)}K`;
  return `${sym}${Math.round(amount)}`;
}

export function formatPct(value: number, digits = 1): string {
  const rounded = Number.isInteger(value) ? value.toString() : value.toFixed(digits);
  return `${rounded}%`;
}

export function formatPctWithCount(pct: number, count: number): string {
  return `${formatPct(pct)} (${count.toLocaleString()})`;
}

export function formatSignedPct(value: number): string {
  const sign = value > 0 ? "+" : value < 0 ? "−" : "";
  return `${sign}${Math.abs(value).toFixed(1)}%`;
}

export function formatInt(value: number): string {
  return value.toLocaleString();
}

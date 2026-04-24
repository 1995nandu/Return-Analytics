import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { ThemeToggle } from "@/components/theme-toggle";

/* ===== Token metadata for the preview swatches ===== */
const NEUTRAL_TOKENS = [
  { name: "background", note: "page surface" },
  { name: "foreground", note: "primary text" },
  { name: "card", note: "raised surface" },
  { name: "muted", note: "subtle fill" },
  { name: "muted-foreground", note: "secondary text" },
  { name: "border", note: "dividers" },
];

const BRAND_TOKENS = [
  { name: "primary", note: "brand action" },
  { name: "primary-foreground", note: "on brand" },
  { name: "accent", note: "soft brand wash" },
  { name: "ring", note: "focus ring" },
];

const SEMANTIC_TOKENS = [
  { name: "success", note: "positive / uptrend" },
  { name: "warning", note: "caution" },
  { name: "destructive", note: "negative / danger" },
  { name: "info", note: "informational" },
];

const CHART_TOKENS = [
  { name: "chart-1", note: "series 1 — indigo" },
  { name: "chart-2", note: "series 2 — emerald" },
  { name: "chart-3", note: "series 3 — amber" },
  { name: "chart-4", note: "series 4 — violet" },
  { name: "chart-5", note: "series 5 — rose" },
];

function Swatch({ name, note }: { name: string; note: string }) {
  return (
    <div className="flex items-center gap-3 rounded-md border border-border bg-card p-3">
      <div
        className="h-10 w-10 shrink-0 rounded-md border border-border"
        style={{ backgroundColor: `var(--${name})` }}
      />
      <div className="min-w-0">
        <div className="font-mono text-xs text-foreground">--{name}</div>
        <div className="truncate text-xs text-muted-foreground">{note}</div>
      </div>
    </div>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Return Analytics
            </div>
            <h1 className="text-lg font-semibold tracking-tight">Design System</h1>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary">v0.1</Badge>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-16 px-6 py-12">
        {/* ===== Colors ===== */}
        <Section
          title="Color tokens"
          description="Every surface in the product is built from these variables. Change one, the whole app follows — like swapping a color style in Figma."
        >
          <div className="space-y-6">
            <div>
              <h3 className="mb-3 text-sm font-medium text-muted-foreground">
                Neutrals & surfaces
              </h3>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                {NEUTRAL_TOKENS.map((t) => (
                  <Swatch key={t.name} {...t} />
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-medium text-muted-foreground">Brand</h3>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {BRAND_TOKENS.map((t) => (
                  <Swatch key={t.name} {...t} />
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-medium text-muted-foreground">Semantic</h3>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {SEMANTIC_TOKENS.map((t) => (
                  <Swatch key={t.name} {...t} />
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-medium text-muted-foreground">
                Chart palette (data viz)
              </h3>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
                {CHART_TOKENS.map((t) => (
                  <Swatch key={t.name} {...t} />
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* ===== Typography ===== */}
        <Section
          title="Typography"
          description="Geist Sans for interface text. Geist Mono for metrics, IDs, and code."
        >
          <Card>
            <CardContent className="space-y-6 pt-6">
              <div>
                <div className="mb-1 font-mono text-xs text-muted-foreground">
                  Display · 36 / 40 · tracking-tight
                </div>
                <div className="text-4xl font-semibold tracking-tight">
                  $1.24M in recovered returns
                </div>
              </div>
              <Separator />
              <div>
                <div className="mb-1 font-mono text-xs text-muted-foreground">
                  H1 · 30 / 36
                </div>
                <h1 className="text-3xl font-semibold tracking-tight">
                  Return rate by channel
                </h1>
              </div>
              <div>
                <div className="mb-1 font-mono text-xs text-muted-foreground">
                  H2 · 24 / 32
                </div>
                <h2 className="text-2xl font-semibold tracking-tight">Top reasons</h2>
              </div>
              <div>
                <div className="mb-1 font-mono text-xs text-muted-foreground">
                  H3 · 18 / 28
                </div>
                <h3 className="text-lg font-semibold">Last 30 days</h3>
              </div>
              <Separator />
              <div>
                <div className="mb-1 font-mono text-xs text-muted-foreground">
                  Body · 14 / 20
                </div>
                <p className="text-sm">
                  Customers who returned items from the Free Shipping cohort had a 34%
                  higher rebuy rate within 60 days.
                </p>
              </div>
              <div>
                <div className="mb-1 font-mono text-xs text-muted-foreground">
                  Caption · 12 / 16 · muted
                </div>
                <p className="text-xs text-muted-foreground">
                  Figures exclude exchanges and gift orders.
                </p>
              </div>
              <div>
                <div className="mb-1 font-mono text-xs text-muted-foreground">
                  Mono · tabular
                </div>
                <p className="font-mono text-sm tabular-nums">
                  ORD-88241 · 2026-04-22 · $142.50
                </p>
              </div>
            </CardContent>
          </Card>
        </Section>

        {/* ===== Radius & Spacing ===== */}
        <Section
          title="Radius"
          description="One radius token drives the whole system. Change --radius to reshape every corner."
        >
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            {[
              { name: "sm", cls: "rounded-sm" },
              { name: "md", cls: "rounded-md" },
              { name: "lg", cls: "rounded-lg" },
              { name: "xl", cls: "rounded-xl" },
              { name: "2xl", cls: "rounded-2xl" },
            ].map((r) => (
              <div
                key={r.name}
                className="flex flex-col items-center gap-2 rounded-md border border-border bg-card p-4"
              >
                <div className={`h-16 w-16 bg-primary ${r.cls}`} />
                <div className="font-mono text-xs text-muted-foreground">{r.name}</div>
              </div>
            ))}
          </div>
        </Section>

        {/* ===== Buttons ===== */}
        <Section title="Buttons" description="Actions. The primary variant carries the brand color.">
          <Card>
            <CardContent className="space-y-6 pt-6">
              <div className="flex flex-wrap gap-3">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
                <Button variant="destructive">Destructive</Button>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm">Small</Button>
                <Button>Default</Button>
                <Button size="lg">Large</Button>
                <Button disabled>Disabled</Button>
              </div>
            </CardContent>
          </Card>
        </Section>

        {/* ===== Badges ===== */}
        <Section title="Badges" description="Status and labels. Useful for tags, filters, and row indicators.">
          <Card>
            <CardContent className="flex flex-wrap gap-2 pt-6">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Refunded</Badge>
              <Badge
                className="border-transparent bg-success text-success-foreground"
              >
                Delivered
              </Badge>
              <Badge
                className="border-transparent bg-warning text-warning-foreground"
              >
                Pending
              </Badge>
              <Badge
                className="border-transparent bg-info text-info-foreground"
              >
                In transit
              </Badge>
            </CardContent>
          </Card>
        </Section>

        {/* ===== Form ===== */}
        <Section title="Form inputs" description="The building blocks of every filter bar and settings page.">
          <Card>
            <CardContent className="grid gap-6 pt-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="jane@acme.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="range">Date range</Label>
                <Select>
                  <SelectTrigger id="range">
                    <SelectValue placeholder="Last 30 days" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7">Last 7 days</SelectItem>
                    <SelectItem value="30">Last 30 days</SelectItem>
                    <SelectItem value="90">Last 90 days</SelectItem>
                    <SelectItem value="ytd">Year to date</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </Section>

        {/* ===== Feedback ===== */}
        <Section title="Alerts & loading" description="Error, empty, and loading states get a real treatment — not placeholder text.">
          <div className="grid gap-4 md:grid-cols-2">
            <Alert>
              <AlertTitle>Sync complete</AlertTitle>
              <AlertDescription>
                12,430 orders synced from Shopify in the last hour.
              </AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <AlertTitle>Connection lost</AlertTitle>
              <AlertDescription>
                We couldn&apos;t reach your data source. Retrying in 30s.
              </AlertDescription>
            </Alert>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Loading skeleton</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Avatar</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    RA
                  </AvatarFallback>
                </Avatar>
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-accent text-accent-foreground">
                    KM
                  </AvatarFallback>
                </Avatar>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* ===== Analytics patterns ===== */}
        <Section
          title="Analytics patterns"
          description="Compositions you'll reuse across dashboards. These use only tokens and primitives — no custom styles."
        >
          {/* KPI cards */}
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                label: "Return rate",
                value: "12.4%",
                delta: "−1.8%",
                positive: true,
              },
              {
                label: "Recovered revenue",
                value: "$84,210",
                delta: "+$6,412",
                positive: true,
              },
              {
                label: "Avg. days to return",
                value: "7.2",
                delta: "+0.4",
                positive: false,
              },
            ].map((k) => (
              <Card key={k.label}>
                <CardHeader className="pb-2">
                  <CardDescription>{k.label}</CardDescription>
                  <CardTitle className="text-3xl font-semibold tabular-nums tracking-tight">
                    {k.value}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <span
                    className="font-mono text-xs tabular-nums"
                    style={{
                      color: k.positive
                        ? "var(--success)"
                        : "var(--destructive)",
                    }}
                  >
                    {k.delta} vs. last 30d
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Tabs + Table */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Returns by reason</CardTitle>
              <CardDescription>Top reasons in the last 30 days.</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="30d">
                <TabsList>
                  <TabsTrigger value="7d">7d</TabsTrigger>
                  <TabsTrigger value="30d">30d</TabsTrigger>
                  <TabsTrigger value="90d">90d</TabsTrigger>
                </TabsList>
                <TabsContent value="30d" className="mt-4">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Reason</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Orders</TableHead>
                        <TableHead className="text-right">Value</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        { r: "Wrong size", s: "Resolved", o: 412, v: "$18,240" },
                        { r: "Damaged", s: "Open", o: 204, v: "$9,120" },
                        { r: "Not as described", s: "Open", o: 178, v: "$7,830" },
                        { r: "Changed mind", s: "Resolved", o: 96, v: "$3,210" },
                      ].map((row) => (
                        <TableRow key={row.r}>
                          <TableCell className="font-medium">{row.r}</TableCell>
                          <TableCell>
                            <Badge
                              variant="secondary"
                              className={
                                row.s === "Open"
                                  ? "border-transparent bg-warning text-warning-foreground"
                                  : "border-transparent bg-success text-success-foreground"
                              }
                            >
                              {row.s}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right font-mono tabular-nums">
                            {row.o}
                          </TableCell>
                          <TableCell className="text-right font-mono tabular-nums">
                            {row.v}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TabsContent>
                <TabsContent value="7d" className="mt-4">
                  <p className="text-sm text-muted-foreground">
                    7-day view placeholder.
                  </p>
                </TabsContent>
                <TabsContent value="90d" className="mt-4">
                  <p className="text-sm text-muted-foreground">
                    90-day view placeholder.
                  </p>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </Section>

        <footer className="border-t border-border pt-8 text-xs text-muted-foreground">
          Return Analytics · Design System · Built with shadcn/ui + Tailwind CSS
        </footer>
      </main>
    </div>
  );
}

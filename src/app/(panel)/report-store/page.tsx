"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FileText, Pencil, RefreshCw, Search } from "lucide-react";
import * as React from "react";
import { toast } from "sonner";

import { PanelHeader } from "@/components/layout/panel-shell";
import {
  Alert,
  Badge,
  Button,
  Card,
  CardBody,
  EmptyState,
  Field,
  Input,
  LoadingBlock,
  Modal,
  Pagination,
  Select,
  Switch,
  Textarea,
} from "@/components/ui";
import { reportStoreAdminApi } from "@/lib/api";
import { ApiError } from "@/lib/api/client";
import { useRequireAuth } from "@/providers/auth-provider";
import type {
  AdminReportOrder,
  AdminReportProduct,
  AdminReportProductUpdate,
  ReportLangCode,
  ReportOrderStatus,
} from "@/types/report-store";

const LANGS: ReportLangCode[] = ["en", "bn", "hi"];
const LANG_NAME: Record<ReportLangCode, string> = { en: "English", bn: "Bengali", hi: "Hindi" };

const STATUS_TONE: Record<ReportOrderStatus, "green" | "red" | "gold" | "blue" | "neutral"> = {
  created: "neutral",
  payment_failed: "red",
  expired: "neutral",
  paid: "blue",
  generating: "blue",
  ready: "green",
  refund_pending: "gold",
  refunded: "gold",
  failed: "red",
};

function rupees(paise: number | null | undefined): string {
  if (paise == null) return "—";
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(
    paise / 100,
  );
}

function when(value: string | null | undefined): string {
  return value ? new Date(value).toLocaleString("en-IN") : "—";
}

function errorText(err: unknown): string {
  return err instanceof ApiError ? err.message : "Something went wrong.";
}

export default function ReportStorePage() {
  const { ready } = useRequireAuth({ roles: ["admin", "super_admin"], signInPath: "/login" });
  const [tab, setTab] = React.useState<"products" | "orders">("products");

  if (!ready) return <LoadingBlock />;
  return (
    <>
      <PanelHeader
        title="Report Store"
        description="Personalised PDF reports sold for rupees through Razorpay. Set prices and turn products on here; follow and fix buyers' orders."
      />
      <div className="mb-6 flex gap-2">
        {(["products", "orders"] as const).map((t) => (
          <Button key={t} variant={tab === t ? "primary" : "secondary"} size="sm" onClick={() => setTab(t)}>
            {t === "products" ? "Products" : "Orders"}
          </Button>
        ))}
      </div>
      {tab === "products" ? <ProductsTab /> : <OrdersTab />}
    </>
  );
}

// ---------------------------------------------------------------- products

function ProductsTab() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["admin", "report-store", "products"],
    queryFn: reportStoreAdminApi.listProducts,
  });
  const [editing, setEditing] = React.useState<AdminReportProduct | null>(null);

  if (isLoading) return <LoadingBlock label="Loading products…" />;
  if (error) return <Alert tone="error">{errorText(error)}</Alert>;
  if (!data?.length) return <EmptyState icon={FileText} title="No products" />;

  return (
    <>
      <Alert tone="info" className="mb-4">
        Products start switched off. Check the price, then turn a product on; it then shows on the website at
        /reports. A price change applies to new orders only.
      </Alert>
      <div className="grid gap-4 md:grid-cols-2">
        {data.map((p) => (
          <Card key={p.slug}>
            <CardBody className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-bold">{p.title.en || p.slug}</p>
                  <p className="text-xs text-muted-foreground">
                    {p.slug} · template {p.template}
                    {p.couple ? " · two people" : ""}
                  </p>
                </div>
                <Badge tone={p.active ? "green" : "neutral"}>{p.active ? "On sale" : "Off"}</Badge>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
                <span>
                  Price{" "}
                  <b>
                    {p.price_coins
                      ? `${p.price_coins} coins`
                      : p.price_paise === 0
                        ? "Free"
                        : rupees(p.price_paise)}
                  </b>
                </span>
                <span>MRP {rupees(p.mrp_paise)}</span>
                <span>Delivery ~{p.delivery_minutes} min</span>
                <span>{p.languages.map((l) => LANG_NAME[l]).join(", ")}</span>
              </div>
              <Button size="sm" variant="outline" onClick={() => setEditing(p)}>
                <Pencil className="size-3.5" />
                Edit
              </Button>
            </CardBody>
          </Card>
        ))}
      </div>
      {editing && <ProductEditor product={editing} onClose={() => setEditing(null)} />}
    </>
  );
}

function ProductEditor({ product, onClose }: { product: AdminReportProduct; onClose: () => void }) {
  const qc = useQueryClient();
  const [active, setActive] = React.useState(product.active);
  const [price, setPrice] = React.useState(String(product.price_paise / 100));
  const [mrp, setMrp] = React.useState(product.mrp_paise ? String(product.mrp_paise / 100) : "");
  const [coins, setCoins] = React.useState(String(product.price_coins ?? 0));
  const [delivery, setDelivery] = React.useState(String(product.delivery_minutes));
  const [languages, setLanguages] = React.useState<ReportLangCode[]>(product.languages);
  const [unknownTime, setUnknownTime] = React.useState(product.allow_unknown_time);
  const [cover, setCover] = React.useState(product.cover_image_url ?? "");
  const [lang, setLang] = React.useState<ReportLangCode>("en");
  const [text, setText] = React.useState(() =>
    Object.fromEntries(
      LANGS.map((l) => [
        l,
        {
          title: product.title[l] ?? "",
          subtitle: product.subtitle[l] ?? "",
          description: product.description[l] ?? "",
          inside: (product.whats_inside[l] ?? []).join("\n"),
        },
      ]),
    ) as Record<ReportLangCode, { title: string; subtitle: string; description: string; inside: string }>,
  );

  const save = useMutation({
    mutationFn: (body: AdminReportProductUpdate) => reportStoreAdminApi.updateProduct(product.slug, body),
    onSuccess: () => {
      toast.success("Product saved.");
      qc.invalidateQueries({ queryKey: ["admin", "report-store", "products"] });
      onClose();
    },
    onError: (err) => toast.error(errorText(err)),
  });

  function submit() {
    const pricePaise = Math.round(Number(price) * 100);
    const mrpPaise = mrp.trim() ? Math.round(Number(mrp) * 100) : 0;
    const minutes = parseInt(delivery, 10);
    const priceCoins = Number(coins);
    if (!Number.isInteger(priceCoins) || priceCoins < 0 || priceCoins > 1_000_000)
      return toast.error("Coins must be a whole number, 0 or more.");
    if (!Number.isFinite(pricePaise) || (pricePaise !== 0 && pricePaise < 100))
      return toast.error("Price must be 0 (free) or at least ₹1.");
    if (mrp.trim() && (!Number.isFinite(mrpPaise) || mrpPaise <= pricePaise))
      return toast.error("MRP must be higher than the price, or empty.");
    if (!Number.isFinite(minutes) || minutes < 5) return toast.error("Delivery time must be at least 5 minutes.");
    if (!languages.length) return toast.error("Choose at least one language.");
    if (!text.en.title.trim()) return toast.error("The English title is required.");

    const pick = (key: "title" | "subtitle" | "description") =>
      Object.fromEntries(LANGS.map((l) => [l, text[l][key].trim()])) as Record<ReportLangCode, string>;
    save.mutate({
      active,
      price_paise: pricePaise,
      price_coins: priceCoins,
      ...(mrp.trim() ? { mrp_paise: mrpPaise } : { clear_mrp: true }),
      delivery_minutes: minutes,
      languages,
      allow_unknown_time: unknownTime,
      ...(cover.trim() ? { cover_image_url: cover.trim() } : { clear_cover_image: true, cover_image_url: null }),
      title: pick("title"),
      subtitle: pick("subtitle"),
      description: pick("description"),
      whats_inside: Object.fromEntries(
        LANGS.map((l) => [
          l,
          text[l].inside
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean)
            .slice(0, 20),
        ]),
      ) as Record<ReportLangCode, string[]>,
    });
  }

  const t = text[lang];
  const setT = (key: keyof typeof t, value: string) =>
    setText((all) => ({ ...all, [lang]: { ...all[lang], [key]: value } }));

  return (
    <Modal
      open
      onClose={onClose}
      size="lg"
      title={`Edit ${product.title.en || product.slug}`}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={submit} loading={save.isPending}>
            Save
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        <Switch
          checked={active}
          onChange={setActive}
          label="On sale"
          description="When on, the product is listed on the website and can be bought."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Price (coins)"
            hint="Wallet coins, taken when the report is ready. Above 0 it replaces the ₹ price. 0 = use the ₹ price."
            required
            htmlFor="rs-coins"
          >
            <Input id="rs-coins" inputMode="numeric" value={coins} onChange={(e) => setCoins(e.target.value)} />
          </Field>
          <Field label="Price (₹)" hint="Used only when coins is 0. 0 = free." required htmlFor="rs-price">
            <Input id="rs-price" inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} />
          </Field>
          <Field label="MRP (₹)" hint="Optional. Only a real earlier price." htmlFor="rs-mrp">
            <Input id="rs-mrp" inputMode="decimal" value={mrp} onChange={(e) => setMrp(e.target.value)} />
          </Field>
          <Field label="Delivery promise (minutes)" htmlFor="rs-delivery">
            <Input id="rs-delivery" inputMode="numeric" value={delivery} onChange={(e) => setDelivery(e.target.value)} />
          </Field>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-sm font-semibold">Report languages</span>
          {LANGS.map((l) => (
            <label key={l} className="flex items-center gap-1.5 text-sm">
              <input
                type="checkbox"
                checked={languages.includes(l)}
                onChange={(e) =>
                  setLanguages((cur) => (e.target.checked ? [...cur, l] : cur.filter((x) => x !== l)))
                }
              />
              {LANG_NAME[l]}
            </label>
          ))}
        </div>
        <Switch
          checked={unknownTime}
          onChange={setUnknownTime}
          label="Allow 'birth time not known'"
          description="Noon is then used; the ascendant and houses may be wrong."
        />
        <Field label="Cover image URL" htmlFor="rs-cover">
          <Input id="rs-cover" value={cover} onChange={(e) => setCover(e.target.value)} placeholder="https://…" />
        </Field>

        <div className="space-y-3 rounded-xl border border-border p-4">
          <div className="flex gap-2">
            {LANGS.map((l) => (
              <Button key={l} size="sm" variant={lang === l ? "primary" : "ghost"} onClick={() => setLang(l)}>
                {LANG_NAME[l]}
              </Button>
            ))}
          </div>
          <Field label="Title" htmlFor="rs-title">
            <Input id="rs-title" maxLength={2000} value={t.title} onChange={(e) => setT("title", e.target.value)} />
          </Field>
          <Field label="Subtitle" htmlFor="rs-subtitle">
            <Input
              id="rs-subtitle"
              maxLength={2000}
              value={t.subtitle}
              onChange={(e) => setT("subtitle", e.target.value)}
            />
          </Field>
          <Field label="Description" htmlFor="rs-desc">
            <Textarea
              id="rs-desc"
              rows={4}
              maxLength={2000}
              value={t.description}
              onChange={(e) => setT("description", e.target.value)}
            />
          </Field>
          <Field label="What's inside" hint="One point per line, up to 20." htmlFor="rs-inside">
            <Textarea id="rs-inside" rows={6} value={t.inside} onChange={(e) => setT("inside", e.target.value)} />
          </Field>
        </div>
      </div>
    </Modal>
  );
}

// ------------------------------------------------------------------ orders

const STATUSES: ReportOrderStatus[] = [
  "created",
  "payment_failed",
  "expired",
  "paid",
  "generating",
  "ready",
  "refund_pending",
  "refunded",
  "failed",
];

function OrdersTab() {
  const [status, setStatus] = React.useState<ReportOrderStatus | "">("");
  const [search, setSearch] = React.useState("");
  const [q, setQ] = React.useState("");
  const [page, setPage] = React.useState(1);
  const [open, setOpen] = React.useState<AdminReportOrder | null>(null);

  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["admin", "report-store", "orders", status, q, page],
    queryFn: () => reportStoreAdminApi.listOrders({ status, q, page }),
  });

  return (
    <div className="space-y-4">
      <form
        className="flex flex-wrap items-end gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          setPage(1);
          setQ(search);
        }}
      >
        <Field label="Status" htmlFor="rs-status">
          <Select
            id="rs-status"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value as ReportOrderStatus | "");
              setPage(1);
            }}
          >
            <option value="">All</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s.replace("_", " ")}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Search" htmlFor="rs-q" className="min-w-64 flex-1">
          <Input
            id="rs-q"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Order number, email, name or Razorpay id"
          />
        </Field>
        <Button type="submit" variant="secondary">
          <Search className="size-4" />
          Search
        </Button>
        <Button type="button" variant="ghost" onClick={() => refetch()} loading={isFetching}>
          <RefreshCw className="size-4" />
        </Button>
      </form>

      {isLoading ? (
        <LoadingBlock label="Loading orders…" />
      ) : error ? (
        <Alert tone="error">{errorText(error)}</Alert>
      ) : !data?.items.length ? (
        <EmptyState icon={FileText} title="No orders" />
      ) : (
        <>
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-muted text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Order</th>
                  <th className="px-4 py-3">Report</th>
                  <th className="px-4 py-3">Buyer</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Created</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((o) => (
                  <tr
                    key={o.id}
                    className="cursor-pointer border-t border-border hover:bg-brand-100/40"
                    onClick={() => setOpen(o)}
                  >
                    <td className="px-4 py-3 font-mono text-xs">{o.order_number}</td>
                    <td className="px-4 py-3">{o.title}</td>
                    <td className="px-4 py-3">
                      <div>{o.person.name}</div>
                      <div className="text-xs text-muted-foreground">{o.email}</div>
                    </td>
                    <td className="px-4 py-3">
                      {o.amount_coins ? `${o.amount_coins} coins` : rupees(o.amount_paise)}
                    </td>
                    <td className="px-4 py-3">
                      <Badge tone={STATUS_TONE[o.status]}>{o.status.replace("_", " ")}</Badge>
                    </td>
                    <td className="px-4 py-3 text-xs">{when(o.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination meta={data.meta} onPage={setPage} />
        </>
      )}

      {open && <OrderDetail order={open} onClose={() => setOpen(null)} onChanged={setOpen} />}
    </div>
  );
}

function OrderDetail({
  order,
  onClose,
  onChanged,
}: {
  order: AdminReportOrder;
  onClose: () => void;
  onChanged: (o: AdminReportOrder) => void;
}) {
  const qc = useQueryClient();
  const [refundReason, setRefundReason] = React.useState("");
  const [askRefund, setAskRefund] = React.useState(false);

  const act = useMutation({
    mutationFn: (action: "reconcile" | "regenerate" | "resend-email" | "refund") =>
      action === "refund"
        ? reportStoreAdminApi.refund(order.id, refundReason.trim())
        : reportStoreAdminApi.orderAction(order.id, action),
    onSuccess: (updated, action) => {
      toast.success(
        {
          reconcile: "Checked with Razorpay.",
          regenerate: "Report queued again.",
          "resend-email": "Email sent again.",
          refund: order.amount_coins ? "Coins refunded to buyer wallet." : "Refund started.",
        }[action],
      );
      onChanged(updated);
      setAskRefund(false);
      qc.invalidateQueries({ queryKey: ["admin", "report-store", "orders"] });
    },
    onError: (err) => toast.error(errorText(err)),
  });

  const s = order.status;
  const rows: [string, React.ReactNode][] = [
    ["Report", `${order.title} (${order.language})`],
    ["Status", <Badge key="s" tone={STATUS_TONE[s]}>{s.replace("_", " ")}</Badge>],
    [
      "Amount",
      order.amount_coins
        ? `${order.amount_coins} coins${order.coins_charged ? " (taken)" : " (not taken yet)"}`
        : rupees(order.amount_paise),
    ],
    ["Buyer email", order.email],
    ["Person", `${order.person.name} · ${order.person.birth} · ${order.person.place}`],
    ...(order.partner
      ? ([["Partner", `${order.partner.name} · ${order.partner.birth} · ${order.partner.place}`]] as [
          string,
          string,
        ][])
      : []),
    ["Razorpay order", order.razorpay_order_id ?? "—"],
    ["Razorpay payment", order.razorpay_payment_id ? `${order.razorpay_payment_id} (${order.payment_method ?? "?"})` : "—"],
    ["Confirmed by", order.verified_via ?? "—"],
    ["Build attempts", String(order.attempts)],
    ["Error", order.failure_reason || order.error_code || "—"],
    ["File", order.file_bytes ? `${Math.round(order.file_bytes / 1024)} KB · ${order.downloads} downloads` : "—"],
    ["Email sent", when(order.email_sent_at)],
    ["Created / paid / ready", `${when(order.created_at)} / ${when(order.paid_at)} / ${when(order.ready_at)}`],
    ["Refund", order.refund_id ? `${order.refund_id} · ${order.refund_reason ?? ""}` : order.refund_error ?? "—"],
  ];

  return (
    <Modal open onClose={onClose} size="lg" title={`Order ${order.order_number}`}>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
        {rows.map(([k, v]) => (
          <React.Fragment key={k}>
            <dt className="text-muted-foreground">{k}</dt>
            <dd className="break-all">{v}</dd>
          </React.Fragment>
        ))}
      </dl>

      <div className="mt-6 flex flex-wrap gap-2">
        {(s === "created" || s === "payment_failed" || s === "expired") && (
          <Button size="sm" variant="secondary" loading={act.isPending} onClick={() => act.mutate("reconcile")}>
            Check payment with Razorpay
          </Button>
        )}
        {(s === "ready" || s === "generating" || s === "paid" || s === "failed") && (
          <Button size="sm" variant="secondary" loading={act.isPending} onClick={() => act.mutate("regenerate")}>
            Build again
          </Button>
        )}
        {s === "ready" && (
          <Button size="sm" variant="secondary" loading={act.isPending} onClick={() => act.mutate("resend-email")}>
            Resend email
          </Button>
        )}
        {((order.amount_paise > 0 &&
          (s === "paid" || s === "generating" || s === "ready" || s === "refund_pending")) ||
          (Boolean(order.amount_coins) &&
            order.coins_charged &&
            (s === "paid" || s === "generating" || s === "ready" || s === "refund_pending" || s === "failed"))) &&
          !askRefund && (
          <Button size="sm" variant="danger" onClick={() => setAskRefund(true)}>
            Refund in full
          </Button>
        )}
      </div>

      {askRefund && (
        <div className="mt-4 space-y-3 rounded-xl border border-danger/30 p-4">
          <Field
            label={order.amount_coins ? "Reason (kept on the order)" : "Reason (sent to Razorpay, kept on the order)"}
            htmlFor="rs-reason"
            required
          >
            <Textarea
              id="rs-reason"
              rows={2}
              maxLength={300}
              value={refundReason}
              onChange={(e) => setRefundReason(e.target.value)}
            />
          </Field>
          <p className="text-xs text-muted-foreground">
            {order.amount_coins
              ? `Gives ${order.amount_coins} coins back to the buyer's wallet. This cannot be undone.`
              : `Refunds ${rupees(order.amount_paise)} to the buyer's original payment method. This cannot be undone.`}
            {s === "ready" ? " The buyer keeps the PDF they already have." : ""}
          </p>
          <div className="flex gap-2">
            <Button size="sm" variant="secondary" onClick={() => setAskRefund(false)}>
              Cancel
            </Button>
            <Button
              size="sm"
              variant="danger"
              disabled={refundReason.trim().length < 3}
              loading={act.isPending}
              onClick={() => act.mutate("refund")}
            >
              Confirm refund
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}

/** Report Store (admin): products the client prices and turns on, and buyers' orders. */

export type ReportLangCode = "en" | "bn" | "hi";
export type Localized = Record<ReportLangCode, string>;

export interface AdminReportProduct {
  id: string;
  slug: string;
  template: "kundli" | "lal_kitab" | "milan" | "varshphal" | "numerology" | string;
  template_options: Record<string, unknown>;
  title: Partial<Localized>;
  subtitle: Partial<Localized>;
  description: Partial<Localized>;
  whats_inside: Partial<Record<ReportLangCode, string[]>>;
  faq: { question: Partial<Localized>; answer: Partial<Localized> }[];
  price_paise: number;
  mrp_paise: number | null;
  /** Above 0: bought with wallet coins, taken when the report is ready. */
  price_coins?: number;
  languages: ReportLangCode[];
  couple: boolean;
  allow_unknown_time: boolean;
  delivery_minutes: number;
  cover_image_url: string | null;
  sample_pages: string[];
  active: boolean;
  sort: number;
  updated_at: string;
}

export interface AdminReportProductUpdate {
  title?: Localized;
  subtitle?: Localized;
  description?: Localized;
  whats_inside?: Record<ReportLangCode, string[]>;
  price_paise?: number;
  mrp_paise?: number;
  price_coins?: number;
  clear_mrp?: boolean;
  languages?: ReportLangCode[];
  allow_unknown_time?: boolean;
  delivery_minutes?: number;
  cover_image_url?: string | null;
  clear_cover_image?: boolean;
  active?: boolean;
  sort?: number;
}

export type ReportOrderStatus =
  | "created"
  | "payment_failed"
  | "expired"
  | "paid"
  | "generating"
  | "ready"
  | "refund_pending"
  | "refunded"
  /** A free report that could not be made; nothing to refund. */
  | "failed";

export interface ReportPersonSummary {
  name: string;
  gender: string;
  birth: string;
  time_known: boolean;
  place: string;
}

export interface AdminReportOrder {
  id: string;
  order_number: string;
  product_slug: string;
  template: string;
  title: string;
  language: string;
  email: string;
  person: ReportPersonSummary;
  partner: ReportPersonSummary | null;
  amount_paise: number;
  amount_coins?: number;
  coins_charged?: boolean;
  currency: string;
  status: ReportOrderStatus;
  stage: string;
  created_at: string;
  paid_at: string | null;
  ready_at: string | null;
  refunded_at: string | null;
  can_download: boolean;
  filename: string | null;
  user_id: string;
  razorpay_order_id: string | null;
  razorpay_payment_id: string | null;
  payment_method: string | null;
  verified_via: string | null;
  attempts: number;
  job_id: string | null;
  error_code: string | null;
  failure_reason: string | null;
  file_bytes: number;
  email_sent_at: string | null;
  downloads: number;
  refund_id: string | null;
  refund_reason: string | null;
  refund_error: string | null;
  updated_at: string;
}

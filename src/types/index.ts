/**
 * Friendly names for the schemas in `api.d.ts`.
 *
 * `api.d.ts` is generated from the backend's OpenAPI document — never edit it.
 * Regenerate with:
 *   npx openapi-typescript src/types/openapi.json -o src/types/api.d.ts
 */

import type { components } from "./api";

type S = components["schemas"];

// ---------------------------------------------------------------- envelope
/** Every successful response from the API has this shape. */
export type ApiEnvelope<T> = { success: boolean; message: string; data: T | null };

export type ValidationDetail = { field: string; message: string; type: string };

export type ApiErrorBody = {
  success: false;
  message: string;
  error_code: string;
  details?: ValidationDetail[] | Record<string, unknown> | null;
};

export type PageMeta = S["PageMeta"];

export interface PaginatedResult<T> {
  items: T[];
  meta: PageMeta;
}

// -------------------------------------------------------------------- auth
export type UserRole = S["UserRole"] | "purohit";
export type UserPublic = Omit<S["UserPublic"], "role"> & {
  role: UserRole;
};
export type AuthResult = Omit<S["AuthResult"], "user"> & {
  user: UserPublic;
};
export type TokenPair = S["TokenPair"];
export type OtpSentResult = S["OtpSentResult"];
export type EmailAvailability = S["EmailAvailability"];
export type AuthProvider = S["AuthProvider"];

// ----------------------------------------------------------------- profile
export type UserProfile = S["UserProfile"];
export type ProfileUpdate = S["ProfileUpdate"];
export type ProfileCompleteness = S["ProfileCompleteness"];
export type BirthDetails = S["BirthDetails"];
export type BirthDetailsInput = S["BirthDetailsInput"];
export type CurrentLocation = S["CurrentLocation"];
export type CurrentLocationInput = S["CurrentLocationInput"];
export type NotificationPreferences = S["NotificationPreferences"];
export type Address = S["Address"];
export type AddressInput = S["AddressInput"];
export type AddressUpdate = S["AddressUpdate"];
export type Gender = S["Gender"];
export type MaritalStatus = S["MaritalStatus"];

// -------------------------------------------------------------- astrologer
export interface ServiceDurationStats {
  chat_minutes: number;
  call_minutes: number;
  video_minutes: number;
  total_minutes?: number;
  chat_hours: number;
  call_hours: number;
  video_hours: number;
  total_hours: number;
  formatted_chat?: string;
  formatted_call?: string;
  formatted_video?: string;
  formatted_total?: string;
}

export type AstrologerPublic = S["AstrologerPublic"] & {
  banner_image_url?: string | null;
  service_duration?: ServiceDurationStats | null;
};
export type AstrologerProfile = S["AstrologerProfile"] & {
  banner_image_url?: string | null;
  service_duration?: ServiceDurationStats | null;
  brahma_pause_until?: string | null;
  brahma_pause_reason?: string | null;
  brahma_pause_activated_at?: string | null;
};
export type AstrologerCreate = S["AstrologerCreate"];
export type AstrologerCreated = S["AstrologerCreated"];
export type AstrologerUpdate = S["AstrologerUpdate"];
export type AstrologerAdminUpdate = S["AstrologerAdminUpdate"];
export type AvailabilityUpdate = S["AvailabilityUpdate"];
export type Availability = S["Availability"];
export type RateCard = S["RateCard"];
export type ResolvedRates = S["ResolvedRates"];
export type RatingSummary = S["RatingSummary"];
export type BankDetails = S["BankDetails"];
export type GalleryImage = S["GalleryImage"];
export type GalleryUploadResult = S["GalleryUploadResult"];
export type Skill = S["Skill"];
export type ConsultationMode = "chat" | "call" | "video" | "appointment";

/** `Paginated[AstrologerPublic]`, which openapi-typescript names awkwardly. */
export type PaginatedAstrologers = S["Paginated_AstrologerPublic_"];

// ------------------------------------------------------------------ health
export type HealthStatus = S["HealthStatus"];

// ------------------------------------------------------------------ labels
export const SKILL_LABELS: Record<Skill, string> = {
  vedic_astrology: "Vedic Astrology",
  numerology: "Numerology",
  tarot: "Tarot",
  vastu: "Vastu",
  palmistry: "Palmistry",
  face_reading: "Face Reading",
  kp_astrology: "KP Astrology",
  lal_kitab: "Lal Kitab",
  nadi: "Nadi",
  prashna: "Prashna",
  love_relationship: "Love & Relationship",
  career_business: "Career & Business",
  finance_wealth: "Finance & Wealth",
};

export const SKILLS = Object.keys(SKILL_LABELS) as Skill[];

export const MODE_LABELS: Record<ConsultationMode, string> = {
  chat: "Chat",
  call: "Call",
  video: "Video",
  appointment: "Appointment",
};

export const MODES = Object.keys(MODE_LABELS) as ConsultationMode[];

export const GENDER_LABELS: Record<Gender, string> = {
  male: "Male",
  female: "Female",
  other: "Other",
  undisclosed: "Prefer not to say",
};

export const MARITAL_LABELS: Record<MaritalStatus, string> = {
  single: "Single",
  engaged: "Engaged",
  married: "Married",
  divorced: "Divorced",
  widowed: "Widowed",
  undisclosed: "Prefer not to say",
};

export const ROLE_LABELS: Record<UserRole, string> = {
  user: "User",
  astrologer: "Astrologer",
  admin: "Admin",
  super_admin: "Super Admin",
  purohit: "Purohit",
};

/** The languages the platform starts with. Free text, so this is only a hint. */
export const COMMON_LANGUAGES = [
  "Hindi",
  "English",
  "Bengali",
  "Marathi",
  "Telugu",
  "Tamil",
  "Gujarati",
  "Kannada",
  "Malayalam",
  "Punjabi",
  "Odia",
  "Assamese",
  "Urdu",
];

// ------------------------------------------------------------------ wallet
export type WalletBalance = S["WalletBalance"];
export type WalletSummary = S["WalletSummary"];
export type WalletTransaction = S["TransactionOut"];
export type TransactionDirection = S["TransactionDirection"];
export type TransactionReason =
  | S["TransactionReason"]
  | "appointment_hold"
  | "appointment_release"
  | "appointment_balance"
  | "feature_usage"
  | "shop_cashback"
  | "shop_purchase"
  | "shop_cashback_reversal";
export type RechargeOptions = S["RechargeOptions"];
export type RechargePack = S["RechargePack"];
export type CreateOrderResponse = S["CreateOrderResponse"];
export type VerifyPaymentResponse = S["VerifyPaymentResponse"];
export type PaymentOrder = S["PaymentOrderOut"] & {
  user_email?: string | null;
  user_name?: string | null;
};
export type PaymentOrderStatus = S["PaymentOrderStatus"];
export type AdminWallet = S["AdminWalletOut"];
export type AdminTransaction = S["AdminTransactionOut"];
export type ReconcileResult = S["ReconcileResult"];

/** What a ledger row is called on screen. */
export const TRANSACTION_REASON_LABELS: Record<TransactionReason, string> = {
  recharge: "Recharge",
  consultation: "Consultation",
  refund: "Refund",
  adjustment: "Adjustment",
  bonus: "Bonus",
  payout: "Payout",
  reversal: "Reversal",
  appointment_deposit: "Appointment booking",
  appointment_hold: "Appointment hold",
  appointment_release: "Appointment release",
  appointment_balance: "Appointment balance",
  feature_usage: "Feature usage",
  shop_cashback: "Shop cashback",
  shop_purchase: "Shop purchase",
  shop_cashback_reversal: "Cashback reversal",
};

export const PAYMENT_STATUS_LABELS: Record<PaymentOrderStatus, string> = {
  created: "Started",
  paid: "Paid",
  failed: "Failed",
  expired: "Expired",
};

export type PlatformSettings = S["PlatformSettingsOut"] & {
  daily_horoscope_coins?: number;
  daily_horoscope_enabled?: boolean;
  annual_horoscope_coins?: number;
  annual_horoscope_enabled?: boolean;
  lal_kitab_coins?: number;
  lal_kitab_enabled?: boolean;
  lal_kitab_pdf_coins?: number;
  lal_kitab_pdf_enabled?: boolean;
  kundli_coins?: number;
  kundli_enabled?: boolean;
  kundli_pdf_coins?: number;
  kundli_pdf_enabled?: boolean;
  kundli_matching_coins?: number;
  kundli_matching_enabled?: boolean;
  kundli_matching_pdf_coins?: number;
  kundli_matching_pdf_enabled?: boolean;
  kp_calculator_coins?: number;
  kp_calculator_enabled?: boolean;
  dasha_calculator_coins?: number;
  dasha_calculator_enabled?: boolean;
  rashi_calculator_coins?: number;
  rashi_calculator_enabled?: boolean;
  nakshatra_calculator_coins?: number;
  nakshatra_calculator_enabled?: boolean;
  palm_reading_coins?: number;
  palm_reading_enabled?: boolean;
  face_reading_coins?: number;
  face_reading_enabled?: boolean;
  numerology_coins?: number;
  numerology_enabled?: boolean;
  numerology_pdf_coins?: number;
  numerology_pdf_enabled?: boolean;
  vastu_coins?: number;
  vastu_enabled?: boolean;
  vastu_compass_coins?: number;
  vastu_compass_enabled?: boolean;
  preview_lock_enabled?: boolean;
  guest_preview_limit_per_hour?: number;
};

export interface FeaturePricingItem {
  feature_id: string;
  name: string;
  coins: number;
  is_free: boolean;
  enabled: boolean;
  description?: string;
}

export interface FeaturePricingUpdate {
  daily_horoscope_coins?: number;
  daily_horoscope_enabled?: boolean;
  annual_horoscope_coins?: number;
  annual_horoscope_enabled?: boolean;
  lal_kitab_coins?: number;
  lal_kitab_enabled?: boolean;
  lal_kitab_pdf_coins?: number;
  lal_kitab_pdf_enabled?: boolean;
  kundli_coins?: number;
  kundli_enabled?: boolean;
  kundli_pdf_coins?: number;
  kundli_pdf_enabled?: boolean;
  kundli_matching_coins?: number;
  kundli_matching_enabled?: boolean;
  kundli_matching_pdf_coins?: number;
  kundli_matching_pdf_enabled?: boolean;
  kp_calculator_coins?: number;
  kp_calculator_enabled?: boolean;
  dasha_calculator_coins?: number;
  dasha_calculator_enabled?: boolean;
  rashi_calculator_coins?: number;
  rashi_calculator_enabled?: boolean;
  nakshatra_calculator_coins?: number;
  nakshatra_calculator_enabled?: boolean;
  palm_reading_coins?: number;
  palm_reading_enabled?: boolean;
  face_reading_coins?: number;
  face_reading_enabled?: boolean;
  numerology_coins?: number;
  numerology_enabled?: boolean;
  numerology_pdf_coins?: number;
  numerology_pdf_enabled?: boolean;
  vastu_coins?: number;
  vastu_enabled?: boolean;
  vastu_compass_coins?: number;
  vastu_compass_enabled?: boolean;
  preview_lock_enabled?: boolean;
  guest_preview_limit_per_hour?: number;
}

export type CoinRateChange = S["CoinRateChangeOut"];

/**
 * Money crosses the wire as integer paise and is only turned into rupees here,
 * so the two apps can never disagree about what a balance means.
 */
export function formatPaise(paise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: paise % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(paise / 100);
}

export function rupeesToPaise(rupees: number): number {
  // Rounded, never truncated: 0.1 + 0.2 in floating point is 0.30000000000000004.
  return Math.round(rupees * 100);
}

/**
 * Coins are what the wallet actually holds. They are never shown as a rupee
 * value, because the admin can change the rate and coins already bought keep
 * the rate they were bought at — so there is no one rupee figure for a balance.
 */
export function formatCoins(coins: number): string {
  return new Intl.NumberFormat("en-IN").format(coins);
}

export function coinWord(coins: number): string {
  return coins === 1 ? "coin" : "coins";
}

// ------------------------------------------------------------------- calls
export interface ExtensionOffer {
  offered: boolean;
  status: "none" | "pending" | "accepted" | "declined" | "expired";
  extra_minutes?: number | null;
  cost_coins: number;
  cost_paise: number;
  offered_at?: string | null;
}

export type Call = S["CallOut"] & {
  appointment_id?: string | null;
  extension_offer?: ExtensionOffer | null;
};
export type CallCredentials = S["CallCredentials"];
export type CallSession = Omit<S["CallSessionOut"], "call"> & {
  call: Call;
};
export type CallStatus = S["CallStatus"];
export type CallParty = S["CallParty"];

/** A call in one of these is still going on. */
export const LIVE_CALL_STATUSES: CallStatus[] = ["ringing", "active"];

export function isCallLive(status: CallStatus): boolean {
  return LIVE_CALL_STATUSES.includes(status);
}

export const CALL_STATUS_LABELS: Record<CallStatus, string> = {
  ringing: "Ringing",
  active: "In progress",
  ended: "Ended",
  declined: "Declined",
  missed: "Missed",
  cancelled: "Cancelled",
  failed: "Failed",
};

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

// -------------------------------------------------------------------- chat
export type Chat = S["ChatOut"];
export type ChatSession = S["ChatSessionOut"];
export type ChatStatus = S["ChatStatus"];

export const LIVE_CHAT_STATUSES: ChatStatus[] = ["requested", "active"];

export function isChatLive(status: ChatStatus): boolean {
  return LIVE_CHAT_STATUSES.includes(status);
}

export const CHAT_STATUS_LABELS: Record<ChatStatus, string> = {
  requested: "Waiting for the astrologer",
  active: "In progress",
  ended: "Ended",
  declined: "Declined",
  missed: "Not picked up",
  cancelled: "Cancelled",
};

// --------------------------------------------------------------- billing
export type ConsultationQuote = S["ConsultationQuote"];
export type SessionBilling = S["SessionBilling"];
export type EarningsSummary = S["EarningsSummary"];
export type EarningsBucket = S["EarningsBucket"];
export type EarningRow = S["EarningRow"] & {
  user_id?: string | null;
  user_name?: string | null;
  user_avatar?: string | null;
  user_image_url?: string | null;
  coins_charged?: number | null;
  gross_paise?: number | null;
};
export type AdminEarningRow = S["AdminEarningRow"] & {
  user_id?: string | null;
  user_name?: string | null;
  user_avatar?: string | null;
  user_image_url?: string | null;
};
export type AdminEarningsSummary = S["AdminEarningsSummary"];

export interface AstrologerEarningsBalance {
  total_earned_paise: number;
  total_settled_paise: number;
  total_pending_paise: number;
  withdrawable_balance_paise: number;
  min_payout_amount_paise: number;
  bank_name?: string | null;
  account_holder_name?: string | null;
  account_number_last4?: string | null;
  ifsc?: string | null;
  upi_id?: string | null;
  upi_qr_url?: string | null;
  upi_qr_public_id?: string | null;
  pan_card?: string | null;
  has_bank_details: boolean;
  beneficiary_type?: "astrologer" | "purohit";
  beneficiary_name?: string | null;
}

export interface AstrologerPayoutRecord {
  id: string;
  beneficiary_user_id?: string | null;
  astrologer_id?: string | null;
  purohit_id?: string | null;
  beneficiary_type?: "astrologer" | "purohit";
  beneficiary_name?: string | null;
  astrologer_name?: string | null;
  amount_paise: number;
  tds_percent: number;
  tds_paise: number;
  net_payable_paise: number;
  payout_method: "bank_transfer" | "upi";
  bank_name?: string | null;
  account_holder_name?: string | null;
  account_number_last4?: string | null;
  account_number_masked?: string | null;
  ifsc?: string | null;
  upi_id?: string | null;
  upi_qr_url?: string | null;
  status: "pending" | "approved" | "settled" | "rejected";
  utr_number?: string | null;
  admin_notes?: string | null;
  rejection_reason?: string | null;
  requested_at: string;
  approved_at?: string | null;
  settled_at?: string | null;
  rejected_at?: string | null;
}

export interface BankDetailsUpdate {
  account_holder_name?: string | null;
  account_number?: string | null;
  ifsc?: string | null;
  bank_name?: string | null;
  upi_id?: string | null;
  upi_qr_url?: string | null;
  pan_card?: string | null;
}

export interface PayoutAnalytics {
  total_payouts_volume_paise: number;
  total_settled_volume_paise: number;
  total_pending_volume_paise: number;
  astrologer_settled_volume_paise: number;
  purohit_settled_volume_paise: number;
  pending_count: number;
  settled_count: number;
  rejected_count: number;
}

export interface BeneficiaryBreakdownItem {
  id: string;
  title: string;
  service_type: "consultation" | "puja";
  user_name?: string | null;
  duration_label?: string | null;
  gross_paise: number;
  earning_paise: number;
  created_at: string;
  status: string;
}

export interface BeneficiaryBreakdownResponse {
  user_id: string;
  beneficiary_name: string;
  beneficiary_type: string;
  total_earnings_paise: number;
  pending_payout_paise: number;
  settled_payout_paise: number;
  items: BeneficiaryBreakdownItem[];
}

/** Earnings are money, so they are paise — never coins. */
export function formatEarning(paise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: paise % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(paise / 100);
}

// ------------------------------------------------------------- appointments
export type VedicPrescription = {
  gemstone?: string | null;
  rudraksha?: string | null;
  mantra?: string | null;
  mantra_count?: number | null;
  daan_remedy?: string | null;
  sankalpa?: string | null;
  astrologer_notes?: string | null;
  updated_at?: string | null;
};

export type Appointment = Omit<S["AppointmentOut"], "peer"> & {
  consultation_pillar?: string | null;
  kundli_id?: string | null;
  birth_details?: Record<string, any> | null;
  prescription?: VedicPrescription | null;
  muhurat_type?: string | null;
  preflight_dossier?: Record<string, any> | null;
  cosmic_synergy_score?: number | null;
  certificate_data?: Record<string, any> | null;
  standby_queue?: Array<Record<string, any>> | null;
  rescheduled_count?: number;
  rescheduled_at?: string | null;
  previous_starts_at?: string | null;
  reschedule_reason?: string | null;
  is_no_show?: boolean;
  no_show_marked_at?: string | null;
  no_show_wait_minutes?: number | null;
  brahma_pause_affected?: boolean;
  brahma_pause_reason?: string | null;
  brahma_pause_until?: string | null;
  rescue_deadline?: string | null;
  abuse_flagged?: boolean;
  abuse_reason?: string | null;
  abuse_flagged_at?: string | null;
  btr_requested?: boolean;
  btr_request_note?: string | null;
  btr_requested_at?: string | null;
  btr_fulfilled?: boolean;
  btr_updated_at?: string | null;
  extension_offered?: boolean;
  extension_offered_minutes?: number | null;
  extension_cost_coins?: number;
  extension_cost_paise?: number;
  extension_offered_at?: string | null;
  extension_status?: "none" | "pending" | "accepted" | "declined" | "expired";
  extension_total_extended_minutes?: number;
  follow_up_pass_enabled?: boolean;
  follow_up_window_days?: number;
  follow_up_expires_at?: string | null;
  follow_up_max_messages?: number;
  follow_up_messages_used?: number;
  follow_up_granted_at?: string | null;
  follow_up_notes?: string | null;
  follow_up_thread?: Array<{
    id: string;
    sender_id: string;
    sender_role: "user" | "astrologer";
    sender_name: string;
    text: string;
    sent_at: string;
  }>;
  is_tatkal?: boolean;
  tatkal_multiplier?: number | null;
  tatkal_premium_paise?: number;
  tatkal_premium_coins?: number;
  is_private?: boolean;
  invite_code?: string | null;
  astrologer_private_notes?: string | null;
  astrologer_private_notes_updated_at?: string | null;
  peer?: S["AppointmentPeer"] | null;
  held_coins?: number;
  held_status?: string;
  cancellation_window_minutes?: number;
  cancel_deadline?: string | null;
  can_cancel?: boolean;
  completed_at?: string | null;
};
export type AppointmentQuote = S["AppointmentQuote"] & {
  balance_due_coins?: number;
  total_coins?: number;
  available_coins?: number;
  is_tatkal?: boolean;
  tatkal_multiplier?: number;
  tatkal_premium_paise?: number;
  tatkal_premium_coins?: number;
  is_private?: boolean;
};
export type AppointmentStatus = S["AppointmentStatus"];
export type AppointmentCard = S["AppointmentCardOut"] & {
  cancellation_window_minutes?: number;
  buffer_minutes?: number;
  follow_up_enabled?: boolean;
  follow_up_window_days?: number;
  follow_up_max_messages?: number;
  tatkal_enabled?: boolean;
  tatkal_default_multiplier?: number;
};
export type AvailabilityWindow = S["WindowOut"] & {
  is_tatkal?: boolean;
  tatkal_multiplier?: number;
  tatkal_fixed_paise?: number | null;
  custom_title?: string | null;
  is_private?: boolean;
};
export type AppointmentDayView = S["DayView"];

export interface AuspiciousEventItem {
  type: string;
  title: string;
  description: string;
  demand_multiplier: number;
  remedy_focus: string;
}

export interface AuspiciousTransitInfo {
  date: string;
  is_auspicious_transit_day: boolean;
  primary_event?: string | null;
  demand_multiplier_hint: number;
  remedial_demand_surge?: string | null;
  recommended_remedies: string[];
  auspicious_events: AuspiciousEventItem[];
  is_tatkal_surge_active: boolean;
  active_tatkal_multiplier?: number | null;
  active_tatkal_windows_count: number;
  badge_label?: string | null;
}

export interface AuspiciousTransitSurgeResult {
  day: string;
  is_auspicious: boolean;
  multiplier: number;
  transit_info: AuspiciousTransitInfo;
  windows_updated: number;
  windows_created: number;
  message: string;
}

export interface PrivateInviteLink {
  id: string;
  astrologer_id: string;
  invite_code: string;
  title: string;
  client_name?: string | null;
  client_email?: string | null;
  has_passcode: boolean;
  custom_price_paise?: number | null;
  discount_percent?: number | null;
  is_tatkal: boolean;
  max_uses: number;
  uses_count: number;
  expires_at?: string | null;
  is_active: boolean;
  created_at: string;
  notes?: string | null;
}

export interface BlacklistedClient {
  user_id: string;
  name: string;
  email_masked?: string | null;
  phone_masked?: string | null;
  avatar_url?: string | null;
  blacklisted_at?: string | null;
  last_reason?: string | null;
  notes?: string | null;
  total_reports: number;
}

export interface WhiteboardStrokePoint {
  x: number;
  y: number;
}

export interface WhiteboardStroke {
  id?: string;
  tool: "pen" | "highlighter" | "arrow" | "laser" | "stamp" | "eraser" | "house_select";
  color: string;
  width: number;
  points: WhiteboardStrokePoint[];
  symbol?: string | null;
  stamp_icon?: string | null;
  timestamp?: number;
}

export interface WhiteboardDrishti {
  planet: string;
  planet_name?: string;
  from_house: number;
  aspect_offsets: number[];
  aspects_houses: number[];
  nature: "auspicious" | "challenging" | "neutral";
  label_en: string;
  label_bn: string;
}

export interface WhiteboardPlanet {
  name: string;
  symbol?: string;
  code?: string;
  sign_num: number;
  house_num: number;
  d9_sign_num?: number;
  d9_house_num?: number;
  is_retrograde?: boolean;
  degree?: number;
  is_transit?: boolean;
}

export interface WhiteboardData {
  id: string;
  call_id: string;
  appointment_id?: string | null;
  is_open: boolean;
  chart_style: "north" | "south" | "east" | "wheel";
  active_tab: "d1" | "d9" | "transit" | "freehand";
  client_name?: string | null;
  birth_date?: string | null;
  birth_time?: string | null;
  birth_place?: string | null;
  asc_sign_num: number;
  planets: WhiteboardPlanet[];
  transit_planets: WhiteboardPlanet[];
  drishti?: WhiteboardDrishti | null;
  highlighted_houses: number[];
  strokes: WhiteboardStroke[];
  version: number;
}

/** What a booking's state is called on screen. */
export const APPOINTMENT_STATUS_LABELS: Record<AppointmentStatus, string> = {
  booked: "Booked",
  cancelled: "Cancelled",
  completed: "Completed",
  missed: "Missed",
};

// ----------------------------------------------------------------- reviews
export type Review = S["ReviewOut"] & {
  author_avatar?: string | null;
  author_avatar_url?: string | null;
  session_id?: string | null;
};
export type ReviewPage = Omit<S["ReviewPage"], "items"> & {
  items: Review[];
};
export type ReviewSummary = S["ReviewSummary"];
export type PendingReview = S["PendingReview"];
export type ReviewKind = S["ReviewKind"];

/** What each kind of consultation is called in a review. */
export const REVIEW_KIND_LABELS: Record<ReviewKind, string> = {
  chat: "Chat",
  call: "Voice call",
  video: "Video call",
  appointment: "Appointment",
};

// ------------------------------------------------------------ face reading
export type FaceReading = S["FaceReadingOut"];
export type FaceReadingSection = S["ReadingSectionOut"];
export type FaceReadingAvailability = S["FaceReadingAvailability"];
export type FaceRule = S["RuleOut"];

// ------------------------------------------------------------ palm reading
export interface PalmRuleCondition {
  metric: string;
  min?: number | null;
  max?: number | null;
  equals?: string | number | boolean | null;
  contains?: string | null;
  [key: string]: unknown;
}

export interface PalmRule {
  id: string;
  feature: string;
  option: string;
  label: string;
  meaning: string;
  area?: string | null;
  source?: string | null;
  requires: string[];
  conditions: PalmRuleCondition[];
  priority: number;
  is_default: boolean;
  enabled: boolean;
  reviewed: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface PalmRuleCreateInput {
  feature: string;
  option: string;
  label: string;
  meaning: string;
  area?: string | null;
  source?: string | null;
  requires?: string[];
  conditions?: PalmRuleCondition[];
  priority?: number;
  is_default?: boolean;
  enabled?: boolean;
  reviewed?: boolean;
}

export interface PalmRuleUpdateInput {
  label?: string;
  meaning?: string;
  area?: string | null;
  source?: string | null;
  requires?: string[];
  conditions?: PalmRuleCondition[];
  priority?: number;
  is_default?: boolean;
  enabled?: boolean;
  reviewed?: boolean;
}

export interface PalmRulesMeta {
  features: Array<{ value: string; label: string }>;
  feature_labels: Record<string, string>;
  requirements: Array<{ value: string; label: string; reason: string }>;
  areas: string[];
}

// ------------------------------------------------------- astro store & shop
export interface ShopProductCategory {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  icon_url?: string | null;
  banner_url?: string | null;
  category_type: string;
  parent_id?: string | null;
  display_order: number;
  is_active: boolean;
  seo_title?: string | null;
  seo_description?: string | null;
  product_count: number;
  created_at: string;
  updated_at: string;
}

export interface ShopProductCategoryCreate {
  name: string;
  slug?: string;
  description?: string;
  icon_url?: string;
  banner_url?: string;
  category_type?: string;
  parent_id?: string;
  display_order?: number;
  is_active?: boolean;
  seo_title?: string;
  seo_description?: string;
}

export interface ShopProduct {
  id: string;
  title: string;
  slug: string;
  sku: string;
  short_description: string;
  detailed_description: string;
  category_id: string;
  category_slug: string;
  category_type: string;
  ruling_planet?: string | null;
  deity?: string | null;
  benefits: string[];
  life_pillars: string[];
  recommended_for_rashis: string[];
  beej_mantra?: string | null;
  wear_instructions?: string | null;
  mrp: number;
  sale_price: number;
  cost_price?: number | null;
  discount_percent: number;
  stock_quantity: number;
  low_stock_threshold: number;
  weight_grams: number;
  in_stock: boolean;
  is_low_stock: boolean;
  images: string[];
  featured_image: string;
  video_url?: string | null;
  certificate_image_url?: string | null;
  free_gift_title?: string | null;
  free_gift_value?: number | null;
  free_gift_badge?: string | null;
  free_gift_image_url?: string | null;
  cashback_percent?: number | null;
  lab_certified?: boolean;
  lab_certificate_name?: string | null;
  lab_certificate_number?: string | null;
  is_active: boolean;
  is_featured: boolean;
  is_energized: boolean;
  is_deleted?: boolean;
  deleted_at?: string | null;
  average_rating: number;
  review_count: number;
  created_at: string;
  updated_at: string;
}

export interface ShopProductInput {
  title: string;
  slug?: string;
  sku?: string;
  short_description: string;
  detailed_description: string;
  category_id: string;
  category_type?: string;
  ruling_planet?: string;
  deity?: string;
  benefits?: string[];
  life_pillars?: string[];
  recommended_for_rashis?: string[];
  beej_mantra?: string;
  wear_instructions?: string;
  mrp: number;
  sale_price: number;
  cost_price?: number;
  stock_quantity?: number;
  low_stock_threshold?: number;
  weight_grams?: number;
  images?: string[];
  featured_image: string;
  video_url?: string;
  certificate_image_url?: string;
  free_gift_title?: string;
  free_gift_value?: number;
  free_gift_badge?: string;
  free_gift_image_url?: string;
  cashback_percent?: number;
  lab_certified?: boolean;
  lab_certificate_name?: string;
  lab_certificate_number?: string;
  is_active?: boolean;
  is_featured?: boolean;
  is_energized?: boolean;
}

export interface ShopProductListResponse {
  items: ShopProduct[];
  total: number;
  page: number;
  limit: number;
  has_more: boolean;
}

export interface StockUpdatePayload {
  quantity: number;
  mode: "set" | "add" | "subtract";
  reason?: string;
}

export interface ShopInventorySummary {
  total_products: number;
  out_of_stock_count: number;
  low_stock_count: number;
  healthy_stock_count: number;
  total_stock_units: number;
  total_inventory_valuation_mrp: number;
  total_inventory_valuation_cost: number;
}

export interface ShopHeroBannerItem {
  id: string;
  title: string;
  subtitle: string;
  cta_text: string;
  cta_link: string;
  badge_text?: string | null;
  image_url: string;
  is_active: boolean;
  hide_text_overlay?: boolean;
}

export interface ShopBannerSettings {
  announcement_bar_text?: string | null;
  announcement_bar_link?: string | null;
  announcement_bar_active: boolean;
  hero_banners: ShopHeroBannerItem[];
}

export interface CloudinaryOrphanCleanupReport {
  scanned_count: number;
  referenced_count: number;
  orphaned_found_count: number;
  purged_count: number;
  failed_count: number;
  dry_run: boolean;
  purged_public_ids: string[];
}

export interface ShopProductRecommendation {
  id: string;
  title: string;
  slug: string;
  sku: string;
  short_description: string;
  sale_price: number;
  mrp: number;
  discount_percent: number;
  featured_image: string;
  category_slug: string;
  category_type: string;
  ruling_planet?: string | null;
  deity?: string | null;
  in_stock: boolean;
  sacred_reason?: string | null;
  store_url: string;
}



export interface CourseAdminItem {
  id: string;
  title: string;
  slug: string;
  subtitle: string;
  category: string;
  level: string;
  language: string;
  instructor_name: string;
  instructor_title: string;
  instructor_avatar?: string | null;
  thumbnail_url: string;
  price: number;
  mrp: number;
  discount_percent: number;
  currency: string;
  duration_hours: number;
  total_lessons: number;
  total_students: number;
  average_rating: number;
  rating_count: number;
  is_featured: boolean;
  is_published?: boolean;
  certificate_enabled: boolean;
  access_duration_days?: number | null;
  promo_video_url?: string | null;
  promo_video_provider?: string;
}

export interface CourseAdminInput {
  title: string;
  slug: string;
  subtitle?: string;
  description: string;
  category?: string;
  level?: string;
  language?: string;
  instructor_name?: string;
  instructor_title?: string;
  instructor_avatar?: string | null;
  thumbnail_url: string;
  promo_video_url?: string | null;
  promo_video_provider?: string;
  price: number;
  mrp: number;
  is_free?: boolean;
  access_duration_days?: number | null;
  certificate_enabled?: boolean;
  what_you_will_learn?: string[];
  prerequisites?: string[];
  tags?: string[];
  is_published?: boolean;
  is_featured?: boolean;
}

export interface CourseSectionAdmin {
  id: string;
  title: string;
  order: number;
  description?: string | null;
  lessons?: CourseLessonAdmin[];
}

export interface CourseLessonAdmin {
  id: string;
  section_id: string;
  title: string;
  order: number;
  duration_minutes: number;
  video_provider: string;
  video_id: string;
  library_id?: string | null;
  is_free_preview: boolean;
  summary?: string | null;
  notes_markdown?: string | null;
  resources?: { title: string; url: string; type: string }[];
}

/**
 * A video slot on Bunny, and permission to upload into it.
 *
 * Deliberately carries no API key. The browser gets a signature that opens
 * this one video and expires; the key stays on our server.
 */
export interface BunnyVideoPlaceholder {
  video_id: string;
  library_id: string;
  title: string;
  tus_endpoint: string;
  authorization_signature: string;
  authorization_expire: number;
}

export interface AdminCourseQuestionAnswer {
  id: string;
  user_id: string;
  user_name: string;
  user_role: string;
  user_avatar?: string | null;
  is_official: boolean;
  content: string;
  created_at: string;
}

export interface AdminCourseQuestion {
  id: string;
  course_id: string;
  course_title: string;
  course_slug: string;
  section_id: string;
  section_title: string;
  lesson_id: string;
  lesson_title: string;
  video_id?: string | null;
  video_provider: string;

  user_id: string;
  user_name: string;
  user_email?: string | null;
  user_phone?: string | null;
  user_avatar?: string | null;
  student_enrolled_at?: string | null;
  student_progress_percent: number;

  timestamp_seconds: number;
  timestamp_formatted: string;
  title: string;
  content: string;
  upvote_count: number;
  answer_count: number;
  is_resolved: boolean;
  has_official_answer: boolean;
  is_pinned: boolean;
  is_hidden: boolean;
  answers: AdminCourseQuestionAnswer[];
  created_at: string;
  updated_at: string;
}

export interface AdminCourseQuestionListResponse {
  questions: AdminCourseQuestion[];
  total: number;
  unanswered_count: number;
  resolved_count: number;
  hidden_count?: number;
}

export interface AdminCourseOrder {
  id: string;
  user_id: string;
  student_name?: string | null;
  student_email?: string | null;
  student_phone?: string | null;
  course_id: string;
  course_title?: string | null;
  course_slug?: string | null;
  razorpay_order_id: string;
  razorpay_payment_id?: string | null;
  receipt: string;
  amount_paise: number;
  amount_inr: number;
  currency: string;
  status: "created" | "paid" | "failed" | "refunded" | string;
  method?: string | null;
  failure_reason?: string | null;
  verified_via?: string | null;
  paid_at?: string | null;
  invoice_number?: string | null;
  invoice_email_sent?: boolean;
  created_at: string;
}

export interface AdminCourseOrderListResponse {
  items: AdminCourseOrder[];
  total: number;
  page: number;
  limit: number;
  pages: number;
  created_count: number;
  paid_count: number;
  failed_count: number;
  refunded_count: number;
}

export interface AdminCourseEnrollment {
  id: string;
  user_id: string;
  student_name?: string | null;
  student_email?: string | null;
  student_phone?: string | null;
  student_avatar?: string | null;
  course_id: string;
  course_title?: string | null;
  course_slug?: string | null;
  payment_id?: string | null;
  order_id?: string | null;
  amount_paid: number;
  currency: string;
  progress_percent: number;
  completed_lessons_count?: number;
  total_lessons_count?: number;
  certificate_issued: boolean;
  certificate_id?: string | null;
  certificate_url?: string | null;
  certificate_issued_at?: string | null;
  invoice_number?: string | null;
  enrolled_at: string;
  expires_at?: string | null;
  is_expired?: boolean;
  last_accessed_at: string;
}

export interface AdminEnrollmentValidityInput {
  mode: "lifetime" | "set_days" | "extend_days" | "set_date";
  days?: number;
  expires_at?: string;
  note?: string;
}

export interface AdminCourseLearnerProgressLesson {
  lesson_id: string;
  title: string;
  order: number;
  duration_minutes: number;
  is_completed: boolean;
  completed_at?: string | null;
  watched_seconds: number;
  credited_seconds: number;
  last_watched_at?: string | null;
}

export interface AdminCourseLearnerProgressSection {
  section_id: string;
  title: string;
  order: number;
  lessons: AdminCourseLearnerProgressLesson[];
}

export interface AdminCourseLearnerDetail {
  enrollment_id: string;
  user_id: string;
  student_name?: string | null;
  student_email?: string | null;
  student_phone?: string | null;
  student_avatar?: string | null;
  course_id: string;
  course_title: string;
  course_slug?: string | null;
  enrolled_at: string;
  expires_at?: string | null;
  is_expired: boolean;
  payment_id?: string | null;
  order_id?: string | null;
  amount_paid: number;
  currency: string;
  progress_percent: number;
  completed_lessons_count: number;
  total_lessons_count: number;
  total_watched_seconds: number;
  certificate_issued: boolean;
  certificate_id?: string | null;
  certificate_url?: string | null;
  certificate_issued_at?: string | null;
  invoice_number?: string | null;
  last_accessed_at: string;
  sections: AdminCourseLearnerProgressSection[];
}

export interface AdminCourseLearnersSummaryStats {
  total_enrolled: number;
  completed_count: number;
  in_progress_count: number;
  not_started_count: number;
  average_progress_percent: number;
  total_revenue: number;
  total_lessons_in_course: number;
}

export interface AdminCourseLearnersResponse {
  course_id: string;
  course_title: string;
  course_slug: string;
  price: number;
  stats: AdminCourseLearnersSummaryStats;
  items: AdminCourseEnrollment[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface AdminCourseEnrollmentListResponse {
  items: AdminCourseEnrollment[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface AdminManualEnrollInput {
  user_id?: string;
  email?: string;
  amount_paid?: number;
  payment_id?: string;
  note?: string;
  access_duration_days?: number;
  expires_at?: string;
}

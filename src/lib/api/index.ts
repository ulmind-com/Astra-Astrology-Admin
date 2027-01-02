/** Typed calls, one function per endpoint. */

import { api, apiFetch } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type {
  Address,
  FaceRule,
  PalmRule,
  PalmRuleCreateInput,
  PalmRuleUpdateInput,
  PalmRulesMeta,
  ReviewPage,
  Review,
  AvailabilityWindow,
  AppointmentCard,
  Appointment,
  AuspiciousTransitInfo,
  AuspiciousTransitSurgeResult,
  BlacklistedClient,
  PrivateInviteLink,
  AddressInput,
  AddressUpdate,
  AdminEarningRow,
  AdminEarningsSummary,
  AdminTransaction,
  AdminWallet,
  AstrologerAdminUpdate,
  AstrologerEarningsBalance,
  AstrologerPayoutRecord,
  BankDetailsUpdate,
  BeneficiaryBreakdownResponse,
  PayoutAnalytics,
  AstrologerCreate,
  AstrologerCreated,
  AstrologerProfile,
  AstrologerPublic,
  AstrologerUpdate,
  AuthResult,
  AvailabilityUpdate,
  Call,
  CallSession,
  Chat,
  ChatSession,
  CoinRateChange,
  ConsultationMode,
  CreateOrderResponse,
  EarningRow,
  EarningsSummary,
  EmailAvailability,
  GalleryUploadResult,
  HealthStatus,
  OtpSentResult,
  PageMeta,
  PaginatedAstrologers,
  PaginatedResult,
  PaymentOrder,
  PaymentOrderStatus,
  PlatformSettings,
  FeaturePricingUpdate,
  ProfileUpdate,
  RechargeOptions,
  ReconcileResult,
  Skill,
  TransactionDirection,
  TransactionReason,
  UserProfile,
  UserPublic,
  VerifyPaymentResponse,
  WalletBalance,
  WalletSummary,
  WalletTransaction,
  WhiteboardData,
  WhiteboardStroke,
  ShopProductCategory,
  ShopProductCategoryCreate,
  ShopProduct,
  ShopProductInput,
  ShopProductListResponse,
  StockUpdatePayload,
  ShopInventorySummary,
  ShopBannerSettings,
  CloudinaryOrphanCleanupReport,
  CourseAdminItem,
  CourseAdminInput,
  CourseSectionAdmin,
  CourseLessonAdmin,
  BunnyVideoPlaceholder,
  AdminCourseQuestion,
  AdminCourseQuestionAnswer,
  AdminCourseQuestionListResponse,
  AdminCourseOrder,
  AdminCourseOrderListResponse,
  AdminCourseEnrollment,
  AdminCourseEnrollmentListResponse,
  AdminCourseLearnerDetail,
  AdminCourseLearnersResponse,
  AdminManualEnrollInput,
  AdminEnrollmentValidityInput,
} from "@/types";
import type { CoPilotBirthDetailsInput, CoPilotSummary } from "@/types/copilot";
import type { LiveUsers } from "@/types/live-users";
import type {
  PushKind,
  PushOverview,
  PushPreview,
  PushSettingsPatch,
  PushMessage,
  PushMessageInput,
  PushTestResult,
} from "@/types/push";
import type { MilanRoom, MilanRoomSession } from "@/types/milan";
import type {
  AdminReportOrder,
  AdminReportProduct,
  AdminReportProductUpdate,
  ReportOrderStatus,
} from "@/types/report-store";

// ------------------------------------------------------------------- auth
export const authApi = {
  checkEmail: (email: string) =>
    api.get<EmailAvailability>(endpoints.auth.emailAvailable, {
      query: { email },
      auth: false,
    }),

  register: (body: {
    email: string;
    password: string;
    first_name: string;
    middle_name?: string | null;
    last_name?: string | null;
  }) => api.post<OtpSentResult>(endpoints.auth.registerEmail, body, { auth: false }),

  verifyRegistration: (email: string, code: string) =>
    api.post<AuthResult>(endpoints.auth.registerVerify, { email, code }, { auth: false }),

  resendCode: (email: string) =>
    api.post<OtpSentResult>(endpoints.auth.registerResend, { email }, { auth: false }),

  login: (email: string, password: string) =>
    api.post<AuthResult>(endpoints.auth.login, { email, password }, { auth: false }),

  google: (idToken: string) =>
    api.post<AuthResult>(endpoints.auth.google, { id_token: idToken }, { auth: false }),

  me: () => api.get<UserPublic>(endpoints.auth.me),

  forgotPassword: (email: string) =>
    api.post<OtpSentResult>(endpoints.auth.forgotPassword, { email }, { auth: false }),

  resetPassword: (email: string, code: string, newPassword: string) =>
    api.post<null>(
      endpoints.auth.resetPassword,
      { email, code, new_password: newPassword },
      { auth: false },
    ),

  changePassword: (newPassword: string, currentPassword?: string | null) =>
    api.post<null>(endpoints.auth.changePassword, {
      new_password: newPassword,
      current_password: currentPassword ?? null,
    }),
};

// ---------------------------------------------------------------- profile
export const userApi = {
  profile: () => api.get<UserProfile>(endpoints.users.me),

  updateProfile: (body: ProfileUpdate) => api.patch<UserProfile>(endpoints.users.me, body),

  uploadAvatar: (file: File) => {
    const form = new FormData();
    form.append("file", file);
    return apiFetch<UserProfile>(endpoints.users.avatar, { method: "POST", body: form });
  },

  removeAvatar: () => api.delete<UserProfile>(endpoints.users.avatar),

  addresses: () => api.get<Address[]>(endpoints.users.addresses),
  addAddress: (body: AddressInput) => api.post<Address>(endpoints.users.addresses, body),
  updateAddress: (id: string, body: AddressUpdate) =>
    api.patch<Address>(endpoints.users.address(id), body),
  deleteAddress: (id: string) => api.delete<null>(endpoints.users.address(id)),
};

// ------------------------------------------------------------- astrologers
export type DirectoryFilters = {
  search?: string;
  skill?: Skill;
  language?: string;
  mode?: ConsultationMode;
  online_only?: boolean;
  featured_only?: boolean;
  min_experience?: number;
  max_coins_per_minute?: number;
  page?: number;
  limit?: number;
};

export const astrologerApi = {
  list: (filters: DirectoryFilters = {}) =>
    api.get<PaginatedAstrologers>(endpoints.astrologers.list, {
      query: filters,
      auth: false,
    }),

  detail: (slugOrId: string) =>
    api.get<AstrologerPublic>(endpoints.astrologers.detail(slugOrId), { auth: false }),

  // the signed-in astrologer's own
  me: () => api.get<AstrologerProfile>(endpoints.astrologers.me),

  updateMe: (body: AstrologerUpdate) =>
    api.patch<AstrologerProfile>(endpoints.astrologers.me, body),

  setAvailability: (body: AvailabilityUpdate) =>
    api.patch<AstrologerProfile>(endpoints.astrologers.availability, body),

  uploadImage: (file: File) => {
    const form = new FormData();
    form.append("file", file);
    return apiFetch<AstrologerProfile>(endpoints.astrologers.image, {
      method: "POST",
      body: form,
    });
  },

  removeImage: () => api.delete<AstrologerProfile>(endpoints.astrologers.image),

  uploadBanner: (file: File) => {
    const form = new FormData();
    form.append("file", file);
    return apiFetch<AstrologerProfile>(endpoints.astrologers.banner, {
      method: "POST",
      body: form,
    });
  },

  removeBanner: () => api.delete<AstrologerProfile>(endpoints.astrologers.banner),

  addGalleryImage: (file: File) => {
    const form = new FormData();
    form.append("file", file);
    return apiFetch<GalleryUploadResult>(endpoints.astrologers.gallery, {
      method: "POST",
      body: form,
    });
  },

  removeGalleryImage: (publicId: string) =>
    api.delete<null>(endpoints.astrologers.galleryImage(publicId)),
};

export interface AstrologerApplicationData {
  id: string;
  application_number: string;
  full_name: string;
  email: string;
  phone: string;
  gender?: string | null;
  age?: number | null;
  address?: string | null;
  city: string;
  state: string;
  pincode?: string | null;
  skills: string[];
  specialisations: string[];
  experience_years: number;
  languages: string[];
  qualifications: string[];
  bio?: string | null;
  avatar_url?: string | null;
  identity_proof_url?: string | null;
  bank_account_number?: string | null;
  bank_ifsc?: string | null;
  bank_account_holder?: string | null;
  bank_name?: string | null;
  upi_id?: string | null;
  pan_card?: string | null;
  status: "pending" | "approved" | "rejected";
  rejection_reason?: string | null;
  reviewed_at?: string | null;
  approved_user_id?: string | null;
  approved_astrologer_id?: string | null;
  created_at: string;
  updated_at: string;
}

export interface AstrologerApplicationApprovalResult {
  application_id: string;
  user_id: string;
  astrologer_id: string;
  display_name: string;
  email: string;
  temporary_password: string;
  email_sent: boolean;
  dashboard_url: string;
  message: string;
}

// ------------------------------------------------------------ abuse reports
export interface AbuseReportListItem {
  id: string;
  astrologer_id: string;
  astrologer_name: string | null;
  client_user_id: string;
  client_name: string | null;
  client_email_masked: string | null;
  reason: string;
  action_taken: string;
  status: string;
  created_at: string;
}

export interface AbuseReportOut {
  id: string;
  astrologer_id: string;
  astrologer_name: string | null;
  astrologer_email: string | null;
  client_user_id: string;
  client_name: string | null;
  client_email_masked: string | null;
  appointment_id: string | null;
  call_id: string | null;
  reason: string;
  notes: string | null;
  action_taken: string;
  status: string;
  reviewed_by: string | null;
  reviewed_at: string | null;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface AbuseReportReviewRequest {
  status: string;
  admin_notes?: string | null;
}

export interface AbuseReportUnblockRequest {
  client_user_id: string;
}

export interface AbuseReportStats {
  total_reports: number;
  pending_reports: number;
  reviewed_reports: number;
  resolved_reports: number;
  dismissed_reports: number;
  reports_today: number;
  reports_this_week: number;
  reports_this_month: number;
  top_flagged_clients: Array<{
    client_user_id: string;
    client_name: string;
    client_email_masked: string | null;
    report_count: number;
  }>;
  top_flagging_astrologers: Array<{
    astrologer_id: string;
    astrologer_name: string;
    report_count: number;
  }>;
  reports_by_status: Record<string, number>;
  reports_by_action: Record<string, number>;
}

export interface PaginatedAbuseReports {
  items: AbuseReportListItem[];
  meta: {
    page: number;
    limit: number;
    total: number;
    total_pages: number;
    has_next: boolean;
    has_prev: boolean;
  };
}

// ----------------------------------------------------- phone notifications
export const adminPushApi = {
  get: () => api.get<PushOverview>(endpoints.admin.push),
  update: (body: PushSettingsPatch) => api.patch<PushOverview>(endpoints.admin.push, body),
  preview: (body: { email?: string; sign?: number; day?: string }) =>
    api.post<PushPreview>(endpoints.admin.pushPreview, body),
  test: (body: { email: string; kind: PushKind }) =>
    api.post<PushTestResult>(endpoints.admin.pushTest, body),
  sendMessage: (body: PushMessageInput & { request_id: string }) =>
    api.post<PushMessage>(endpoints.admin.pushMessages, body),
  testMessage: (body: PushMessageInput & { email: string }) =>
    api.post<PushTestResult>(endpoints.admin.pushMessageTest, body),
};

// ------------------------------------------------------------------ admin
export const adminApi = {
  liveUsers: () => api.get<LiveUsers>(endpoints.admin.liveUsers),

  listAstrologers: (params: { search?: string; skip?: number; limit?: number } = {}) =>
    api.get<AstrologerProfile[]>(endpoints.admin.astrologers, { query: params }),

  getAstrologer: (id: string) => api.get<AstrologerProfile>(endpoints.admin.astrologer(id)),

  createAstrologer: (body: AstrologerCreate) =>
    api.post<AstrologerCreated>(endpoints.admin.astrologers, body),

  updateAstrologer: (id: string, body: AstrologerAdminUpdate) =>
    api.patch<AstrologerProfile>(endpoints.admin.astrologer(id), body),

  deactivateAstrologer: (id: string) => api.delete<null>(endpoints.admin.astrologer(id)),

  listAstrologerApplications: (params?: {
    status?: string;
    search?: string;
    limit?: number;
    offset?: number;
  }) =>
    api.get<AstrologerApplicationData[]>(endpoints.admin.astrologerApplications, { query: params }),

  getAstrologerApplication: (id: string) =>
    api.get<AstrologerApplicationData>(endpoints.admin.astrologerApplication(id)),

  approveAstrologerApplication: (id: string) =>
    api.post<AstrologerApplicationApprovalResult>(endpoints.admin.approveAstrologerApplication(id)),

  rejectAstrologerApplication: (id: string, body: { reason?: string }) =>
    api.post<AstrologerApplicationData>(endpoints.admin.rejectAstrologerApplication(id), body),
};

// ------------------------------------------------------------ admin: abuse reports
export const adminAbuseApi = {
  list: (params: {
    page?: number;
    limit?: number;
    status?: string;
    astrologer_id?: string;
    client_user_id?: string;
    search?: string;
    from_date?: string;
    to_date?: string;
  } = {}) =>
    api.get<PaginatedAbuseReports>(endpoints.admin.abuseReports, {
      query: {
        page: params.page,
        limit: params.limit,
        status: params.status || undefined,
        astrologer_id: params.astrologer_id || undefined,
        client_user_id: params.client_user_id || undefined,
        search: params.search || undefined,
        from_date: params.from_date || undefined,
        to_date: params.to_date || undefined,
      },
    }),

  get: (id: string) => api.get<AbuseReportOut>(endpoints.admin.abuseReport(id)),

  review: (id: string, body: AbuseReportReviewRequest) =>
    api.patch<AbuseReportOut>(endpoints.admin.abuseReportReview(id), body),

  unblockClient: (id: string, body: AbuseReportUnblockRequest) =>
    api.post<{ unblocked: boolean; client_user_id: string }>(
      endpoints.admin.abuseReportUnblock(id),
      body,
    ),

  stats: () => api.get<AbuseReportStats>(endpoints.admin.abuseReportStats),
};

// ----------------------------------------------------------------- health
export const healthApi = {
  check: () => api.get<HealthStatus>(endpoints.health, { auth: false }),
};

// ----------------------------------------------------------------- wallet
export const walletApi = {
  summary: () => api.get<WalletSummary>(endpoints.wallet.summary),

  transactions: (params: { page?: number; limit?: number; reason?: TransactionReason } = {}) =>
    api.get<{ items: WalletTransaction[]; meta: PageMeta }>(endpoints.wallet.transactions, {
      query: { page: params.page, limit: params.limit, reason: params.reason },
    }),

  rechargeOptions: () => api.get<RechargeOptions>(endpoints.wallet.rechargeOptions),

  createOrder: (amount_paise: number) =>
    api.post<CreateOrderResponse>(endpoints.wallet.rechargeOrder, { amount_paise }),

  verify: (body: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
  }) => api.post<VerifyPaymentResponse>(endpoints.wallet.rechargeVerify, body),
};

// ---------------------------------------------------------- admin: wallets
export const adminWalletApi = {
  list: (params: { page?: number; limit?: number; search?: string; frozen?: boolean } = {}) =>
    api.get<{ items: AdminWallet[]; meta: PageMeta }>(endpoints.admin.wallets, {
      query: params,
    }),

  get: (userId: string) => api.get<WalletBalance>(endpoints.admin.wallet(userId)),

  transactions: (
    params: {
      page?: number;
      limit?: number;
      user_id?: string;
      reason?: TransactionReason;
      direction?: TransactionDirection;
    } = {},
  ) =>
    api.get<{ items: AdminTransaction[]; meta: PageMeta }>(endpoints.admin.walletTransactions, {
      query: params,
    }),

  adjust: (
    userId: string,
    body: { direction: TransactionDirection; amount_coins: number; reason: string },
  ) => api.post<WalletBalance>(endpoints.admin.walletAdjust(userId), body),

  freeze: (userId: string, body: { frozen: boolean; reason?: string | null }) =>
    api.post<WalletBalance>(endpoints.admin.walletFreeze(userId), body),

  reconcile: (userId: string) =>
    api.post<ReconcileResult>(endpoints.admin.walletReconcile(userId), {}),

  payments: (params: { page?: number; limit?: number; status?: PaymentOrderStatus } = {}) =>
    api.get<{ items: PaymentOrder[]; meta: PageMeta }>(endpoints.admin.payments, {
      query: params,
    }),

  reconcilePayment: (orderId: string) =>
    api.post<PaymentOrder>(endpoints.admin.paymentReconcile(orderId), {}),
};

// --------------------------------------------------------- admin: settings
export const adminSettingsApi = {
  get: () => api.get<PlatformSettings>(endpoints.admin.settings),

  setCoinRate: (coins_per_rupee: number, note?: string) =>
    api.patch<PlatformSettings>(endpoints.admin.settings, { coins_per_rupee, note }),

  coinRateHistory: () => api.get<CoinRateChange[]>(endpoints.admin.coinRateHistory),

  setConsultationDefaults: (body: {
    default_chat_coins_per_minute?: number;
    default_call_coins_per_minute?: number;
    default_video_coins_per_minute?: number;
    default_commission_percent?: number;
    min_session_minutes?: number;
    max_session_minutes?: number;
    chat_retention_days?: number;
    appointment_commission_percent?: number;
    min_appointment_minutes?: number;
    max_appointment_minutes?: number;
    appointment_booking_days_ahead?: number;
    face_reading_coins?: number;
    face_reading_enabled?: boolean;
  }) => api.patch<PlatformSettings>(endpoints.admin.consultationDefaults, body),

  earnings: () => api.get<AdminEarningsSummary>(endpoints.admin.earnings),

  recentEarnings: (limit = 100) =>
    api.get<AdminEarningRow[]>(endpoints.admin.earningsRecent, { query: { limit } }),

  setRechargeLimits: (body: {
    min_recharge_paise?: number;
    max_recharge_paise?: number;
  }) => api.patch<PlatformSettings>(endpoints.admin.rechargeLimits, body),

  setFeaturePricing: (body: FeaturePricingUpdate) =>
    api.patch<PlatformSettings>(endpoints.admin.featurePricing, body),
};

// ------------------------------------------------------------------- calls
export const callApi = {
  start: (astrologer_id: string, mode: ConsultationMode = "video") =>
    api.post<CallSession>(endpoints.calls.start, { astrologer_id, mode }),

  active: () => api.get<CallSession | null>(endpoints.calls.active),

  get: (id: string) => api.get<CallSession>(endpoints.calls.detail(id)),

  accept: (id: string) => api.post<CallSession>(endpoints.calls.accept(id), {}),

  decline: (id: string) => api.post<Call>(endpoints.calls.decline(id), {}),

  end: (id: string, reason?: string) => api.post<Call>(endpoints.calls.end(id), { reason }),

  heartbeat: (id: string) => api.post<Call>(endpoints.calls.heartbeat(id), {}),

  /** The live Co-Pilot summary for this call's client. Only this call's
   *  astrologer may read it, and only while the session is live. Omitting
   *  the language lets the backend answer in the astrologer's own. */
  copilot: (id: string) => api.get<CoPilotSummary>(endpoints.calls.copilot(id)),

  updateCopilotBirthDetails: (id: string, payload: CoPilotBirthDetailsInput) =>
    api.post<CoPilotSummary>(endpoints.calls.copilotBirthDetails(id), payload),

  extend: (id: string, extra_minutes: number) =>
    api.post<Call>(endpoints.calls.extend(id), { extra_minutes }),

  history: (params: { page?: number; limit?: number } = {}) =>
    api.get<{ items: Call[]; meta: PageMeta }>(endpoints.calls.history, { query: params }),
};

// ------------------------------------------------------------------ milan
/** The multi-party Vedic chamber, from the astrologer's side. Opening one,
 *  inviting guests and paying for it are all the host's, on the user site. */
export const milanApi = {
  active: () => api.get<MilanRoomSession | null>(endpoints.milan.active),
  incoming: () => api.get<MilanRoom | null>(endpoints.milan.incoming),
  get: (id: string) => api.get<MilanRoomSession>(endpoints.milan.detail(id)),
  accept: (id: string) => api.post<MilanRoomSession>(endpoints.milan.accept(id), {}),
  decline: (id: string) => api.post<MilanRoom>(endpoints.milan.decline(id), {}),
  heartbeat: (id: string) => api.post<MilanRoom>(endpoints.milan.heartbeat(id), {}),
  end: (id: string, reason?: string) =>
    api.post<MilanRoom>(endpoints.milan.end(id), null, {
      query: reason ? { reason } : undefined,
    }),
};


// -------------------------------------------------------------- whiteboard
export const whiteboardApi = {
  get: (callId: string) =>
    api.get<WhiteboardData>(`/calls/${callId}/whiteboard`),

  sync: (
    callId: string,
    payload: {
      is_open?: boolean;
      chart_style?: string;
      active_tab?: string;
      drishti?: any;
      highlighted_houses?: number[];
      strokes?: WhiteboardStroke[];
      append_stroke?: WhiteboardStroke;
      clear_strokes?: boolean;
    },
  ) => api.post<WhiteboardData>(`/calls/${callId}/whiteboard/sync`, payload),

  clear: (callId: string) =>
    api.post<WhiteboardData>(`/calls/${callId}/whiteboard/clear`, {}),

  toggle: (callId: string) =>
    api.post<WhiteboardData>(`/calls/${callId}/whiteboard/toggle`, {}),

  loadChart: (
    callId: string,
    payload: {
      name?: string;
      date: string;
      time: string;
      place?: string;
      latitude?: number;
      longitude?: number;
      timezone_offset?: number;
    },
  ) => api.post<WhiteboardData>(`/calls/${callId}/whiteboard/load-chart`, payload),
};

// -------------------------------------------------------------------- chat
export const chatApi = {
  start: (astrologer_id: string) =>
    api.post<ChatSession>(endpoints.chats.start, { astrologer_id }),

  active: () => api.get<ChatSession | null>(endpoints.chats.active),

  get: (id: string) => api.get<ChatSession>(endpoints.chats.detail(id)),

  accept: (id: string) => api.post<ChatSession>(endpoints.chats.accept(id), {}),

  decline: (id: string) => api.post<Chat>(endpoints.chats.decline(id), {}),

  end: (id: string, reason?: string) => api.post<Chat>(endpoints.chats.end(id), { reason }),

  heartbeat: (id: string) => api.post<Chat>(endpoints.chats.heartbeat(id), {}),

  extend: (id: string, extra_minutes: number) =>
    api.post<Chat>(endpoints.chats.extend(id), { extra_minutes }),

  history: (params: { page?: number; limit?: number } = {}) =>
    api.get<{ items: Chat[]; meta: PageMeta }>(endpoints.chats.history, { query: params }),
};

// ------------------------------------------------------ astrologer: earnings
export const earningsApi = {
  summary: () => api.get<EarningsSummary>(endpoints.astrologers.myEarnings),

  balance: () => api.get<AstrologerEarningsBalance>("/astrologers/me/earnings/balance"),

  recent: (limit = 50, skip = 0, mode?: string, search?: string) =>
    api.get<EarningRow[]>(endpoints.astrologers.myEarningsRecent, {
      query: { limit, skip, mode: mode || undefined, search: search || undefined },
    }),

  paginated: (params: {
    page?: number;
    limit?: number;
    mode?: string;
    search?: string;
    window?: string;
  }) =>
    api.get<PaginatedResult<EarningRow>>("/astrologers/me/earnings/paginated", {
      query: {
        page: params.page ?? 1,
        limit: params.limit ?? 10,
        mode: params.mode || undefined,
        search: params.search || undefined,
        window: params.window || undefined,
      },
    }),

  requestPayout: (body: {
    amount_paise: number;
    payout_method: string;
    bank_name?: string;
    account_holder_name?: string;
    account_number?: string;
    ifsc?: string;
    upi_id?: string;
  }) => api.post<AstrologerPayoutRecord>("/astrologers/me/earnings/payout-request", body),

  myPayouts: (limit = 50) =>
    api.get<AstrologerPayoutRecord[]>("/astrologers/me/earnings/payouts", { query: { limit } }),

  updateBankDetails: (body: BankDetailsUpdate) =>
    api.patch<{ saved: boolean }>("/earnings/bank-details", body),

  uploadUpiQr: (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.post<{ upi_qr_url: string; upi_qr_public_id: string }>("/earnings/upi-qr", formData);
  },

  deleteUpiQr: () => api.delete<{ deleted: boolean }>("/earnings/upi-qr"),

  adminPayouts: (status?: string, limit = 100, beneficiary_type?: string) =>
    api.get<AstrologerPayoutRecord[]>("/admin/earnings/payouts", {
      query: { status: status || undefined, beneficiary_type: beneficiary_type || undefined, limit },
    }),

  adminPayoutAnalytics: () =>
    api.get<PayoutAnalytics>("/admin/earnings/payout-analytics"),

  adminBeneficiaryBreakdown: (userId: string) =>
    api.get<BeneficiaryBreakdownResponse>(`/admin/earnings/beneficiary/${userId}/breakdown`),

  adminSettlePayout: (id: string, body: { utr_number: string; admin_notes?: string }) =>
    api.post<AstrologerPayoutRecord>(`/admin/earnings/payouts/${id}/settle`, body),

  adminRejectPayout: (id: string, body: { rejection_reason: string }) =>
    api.post<AstrologerPayoutRecord>(`/admin/earnings/payouts/${id}/reject`, body),

  adminPaginated: (params: {
    page?: number;
    limit?: number;
    mode?: string;
    search?: string;
  }) =>
    api.get<PaginatedResult<AdminEarningRow>>("/admin/earnings/paginated", {
      query: {
        page: params.page ?? 1,
        limit: params.limit ?? 20,
        mode: params.mode || undefined,
        search: params.search || undefined,
      },
    }),
};

// ------------------------------------------------------------ appointments
export const appointmentApi = {
  /** The astrologer's own price card. */
  card: () => api.get<AppointmentCard>(endpoints.appointments.myCard),

  updateCard: (body: {
    enabled?: boolean;
    price_paise?: number;
    block_minutes?: number;
    cancellation_window_minutes?: number;
    buffer_minutes?: number;
    follow_up_enabled?: boolean;
    follow_up_window_days?: number;
    follow_up_max_messages?: number;
    tatkal_enabled?: boolean;
    tatkal_default_multiplier?: number;
  }) => api.patch<AppointmentCard>(endpoints.appointments.myCard, body),

  windows: (days = 60) =>
    api.get<AvailabilityWindow[]>(endpoints.appointments.myWindows, { query: { days } }),

  addWindow: (
    starts_at: string,
    ends_at: string,
    extra?: {
      day?: string;
      timezone?: string;
      is_tatkal?: boolean;
      tatkal_multiplier?: number;
      tatkal_fixed_paise?: number | null;
      custom_title?: string | null;
      is_private?: boolean;
    },
  ) =>
    api.post<AvailabilityWindow>(endpoints.appointments.myWindows, {
      starts_at,
      ends_at,
      timezone: extra?.timezone ?? (typeof Intl !== "undefined" ? Intl.DateTimeFormat().resolvedOptions().timeZone : "Asia/Kolkata"),
      ...(extra || {}),
    }),

  removeWindow: (id: string) => api.delete<null>(endpoints.appointments.myWindow(id)),

  schedule: (upcoming_only = true) =>
    api.get<Appointment[]>(endpoints.appointments.mySchedule, { query: { upcoming_only } }),

  /**
   * The schedule with paging state. Without a cursor: the usual answer (the
   * newest bookings, capped). With one: the next page of older bookings.
   */
  schedulePage: (upcoming_only = true, cursor?: string | null) =>
    api.getPage<Appointment>(endpoints.appointments.mySchedule, {
      query: { upcoming_only },
      cursor,
      limit: cursor ? 50 : null,
    }),

  cancel: (id: string, reason?: string) =>
    api.post<Appointment>(endpoints.appointments.cancel(id), { reason: reason ?? null }),

  complete: (id: string) =>
    api.post<Appointment>(`/appointments/${id}/complete`, {}),

  updatePrescription: (
    id: string,
    body: {
      gemstone?: string | null;
      rudraksha?: string | null;
      mantra?: string | null;
      mantra_count?: number | null;
      daan_remedy?: string | null;
      sankalpa?: string | null;
      astrologer_notes?: string | null;
    },
  ) => api.patch<Appointment>(`/appointments/${id}/prescription`, body),

  getPreflight: (id: string, refresh?: boolean) =>
    api.get<Record<string, any>>(`/appointments/${id}/preflight${refresh ? "?refresh=true" : ""}`),

  getKarmicVault: (id: string) =>
    api.get<Record<string, any>>(`/appointments/${id}/karmic-vault`),

  getCertificate: (id: string) =>
    api.get<{
      certificate_id: string;
      issued_at: string;
      astrologer: { name: string; title: string; avatar_url?: string };
      client: { name: string; email?: string };
      consultation_pillar: string;
      session_duration_minutes: number;
      sacred_prescription: {
        consecrated_gemstone: string;
        sacred_rudraksha: string;
        vedic_mantra: string;
        japa_count: number;
        daan_charity_ritual: string;
        sankalpa?: string;
        astrologer_guidance: string;
      };
      vedic_shlokas?: Array<{ sanskrit: string; transliteration?: string; meaning: string }>;
      verification_url: string;
      qr_code_url?: string;
      digital_seal: {
        verification_hash: string;
        seal_title: string;
        seal_motto: string;
        status: string;
        signature?: string;
      };
    }>(`/appointments/${id}/certificate`),

  getCertificateHtmlUrl: (id: string) =>
    `${process.env.NEXT_PUBLIC_API_URL || "https://api.divinlink.com"}/api/v1/appointments/${id}/certificate/html`,

  reschedule: (id: string, new_starts_at: string, reason?: string) =>
    api.post<Appointment>(`/appointments/${id}/reschedule`, { new_starts_at, reason: reason ?? null }),

  markNoShow: (id: string, reason?: string) =>
    api.post<Appointment>(`/appointments/${id}/no-show`, { reason: reason ?? null }),

  joinChamber: (id: string) =>
    api.post<{
      call_id: string;
      room_id: string;
      token: string;
      starts_at: string;
      ends_at: string;
      minutes: number;
    }>(`/appointments/${id}/chamber`, {}),

  activateBrahmaPause: (body: { duration_hours: number; reason?: string | null }) =>
    api.post<{ pause_until: string; affected_appointments_count: number; reason?: string | null }>(
      `/appointments/brahma-pause`,
      body,
    ),

  resumeBrahmaPause: () =>
    api.post<{ message: string }>(`/appointments/brahma-pause/resume`, {}),

  redFlag: (
    id: string,
    body: {
      reason: string;
      notes?: string | null;
      blacklist_client?: boolean;
      terminate_call?: boolean;
    },
  ) => api.post<Appointment>(`/appointments/${id}/red-flag`, body),

  myBlacklist: () => api.get<BlacklistedClient[]>(`/appointments/me/blacklist`),

  myBlacklistPage: (cursor?: string | null) =>
    api.getPage<BlacklistedClient>(`/appointments/me/blacklist`, { cursor }),

  unblockClient: (userId: string) =>
    api.post<{ message: string }>(`/appointments/me/blacklist/${userId}/unblock`, {}),

  requestBtr: (id: string, note?: string | null) =>
    api.post<Appointment>(`/appointments/${id}/request-btr`, { note: note ?? null }),

  offerExtension: (id: string, extra_minutes: number = 10) =>
    api.post<Appointment>(`/appointments/${id}/extension/offer`, { extra_minutes }),

  issueFollowUpPass: (
    id: string,
    body: { window_days?: number; max_messages?: number; notes?: string | null },
  ) => api.post<Appointment>(`/appointments/${id}/follow-up/issue`, body),

  sendFollowUpMessage: (id: string, text: string) =>
    api.post<Appointment>(`/appointments/${id}/follow-up/message`, { text }),

  updatePrivateNotes: (id: string, notes: string) =>
    api.patch<Appointment>(`/appointments/${id}/private-notes`, { notes }),

  openTatkalWindow: (body: {
    starts_at: string;
    minutes?: number;
    multiplier?: number;
    fixed_paise?: number | null;
    custom_title?: string;
    is_private?: boolean;
  }) => api.post<AvailabilityWindow>("/appointments/me/tatkal-window", body),

  createPrivateLink: (body: {
    title: string;
    client_name?: string;
    client_email?: string;
    passcode?: string;
    custom_price_paise?: number;
    discount_percent?: number;
    is_tatkal?: boolean;
    max_uses?: number;
    expires_in_hours?: number;
    notes?: string;
  }) => api.post<PrivateInviteLink>("/appointments/me/private-links", body),

  getPrivateLinks: () =>
    api.get<PrivateInviteLink[]>("/appointments/me/private-links"),

  getPrivateLinksPage: (cursor?: string | null) =>
    api.getPage<PrivateInviteLink>("/appointments/me/private-links", { cursor }),

  deletePrivateLink: (id: string) =>
    api.delete<{ message: string }>(`/appointments/me/private-links/${id}`),

  getGoogleCalendarAuthUrl: (redirectUri?: string) =>
    api.get<{ configured: boolean; auth_url: string; mode: string; message: string }>(
      `/appointments/google-calendar/auth-url${redirectUri ? `?redirect_uri=${encodeURIComponent(redirectUri)}` : ""}`
    ),

  googleCalendarCallback: (code: string, redirectUri?: string) =>
    api.post<{ connected: boolean; email: string; mode: string; message: string }>(
      "/appointments/google-calendar/callback",
      { code, redirect_uri: redirectUri }
    ),

  syncGoogleCalendar: () =>
    api.post<{ connected: boolean; email: string; busy_count: number; message: string }>(
      "/appointments/google-calendar/sync"
    ),

  disconnectGoogleCalendar: () =>
    api.post<{ connected: boolean }>("/appointments/google-calendar/disconnect"),

  getGoogleCalendarStatus: () =>
    api.get<{
      connected: boolean;
      email: string | null;
      sync_enabled: boolean;
      last_synced_at: string | null;
      busy_count: number;
      busy_intervals: Array<{ starts_at: string; ends_at: string; title: string; source: string; is_external: boolean }>;
    }>("/appointments/google-calendar/status"),

  verifyCertificate: (appointmentId: string) =>
    api.get<any>(`/appointments/prescription/${appointmentId}/verify`, { auth: false }),

  getAuspiciousTransit: (on?: string) =>
    api.get<AuspiciousTransitInfo>(
      `/appointments/auspicious-transit${on ? `?on=${encodeURIComponent(on)}` : ""}`
    ),

  activateTransitSurge: (body: {
    day: string;
    multiplier?: number;
    custom_title?: string | null;
    open_surge_window?: boolean;
    from_time?: string;
    to_time?: string;
  }) => api.post<AuspiciousTransitSurgeResult>("/appointments/me/auspicious-transit-surge", body),

  deactivateTransitSurge: (body: { day: string }) =>
    api.post<AuspiciousTransitSurgeResult>("/appointments/me/auspicious-transit-surge/deactivate", body),
};

// ----------------------------------------------------------------- reviews
export const reviewApi = {
  forMe: (params: { skip?: number; limit?: number } = {}) =>
    api.get<ReviewPage>(endpoints.reviews.forMe, { query: params }),

  forAstrologer: (astrologerId: string, params: { skip?: number; limit?: number } = {}) =>
    api.get<ReviewPage>(endpoints.reviews.forAstrologer(astrologerId), { query: params }),

  myReviews: (params: { skip?: number; limit?: number } = {}) =>
    api.get<ReviewPage>(endpoints.reviews.myAstrologerReviews, { query: params }),

  /** Hiding is not deleting: the row stays, it just stops counting. */
  setHidden: (reviewId: string, hidden: boolean, reason?: string) =>
    api.patch<Review>(endpoints.reviews.hide(reviewId), { hidden, reason: reason ?? null }),
};

// ------------------------------------------------------------ face reading
export const faceReadingApi = {
  /** Where the client's corrections land. Editing a row changes every future
   *  reading — no deploy. */
  rules: (feature?: string) =>
    api.get<FaceRule[]>(endpoints.faceReading.rules, { query: { feature } }),

  updateRule: (
    id: string,
    body: {
      label?: string;
      meaning?: string;
      area?: string | null;
      conditions?: Array<Record<string, unknown>>;
      priority?: number;
      enabled?: boolean;
      reviewed?: boolean;
    },
  ) => api.patch<FaceRule>(endpoints.faceReading.rule(id), body),
};

// ------------------------------------------------------------ palm reading
export const palmReadingApi = {
  /** Palm reading rules catalog for admin review, editing and calibration. */
  rules: (params?: {
    feature?: string;
    area?: string;
    enabled?: boolean;
    reviewed?: boolean;
    search?: string;
  }) => api.get<PalmRule[]>(endpoints.palmReading.rules, { query: params }),

  rule: (id: string) =>
    api.get<PalmRule>(endpoints.palmReading.rule(id)),

  meta: () =>
    api.get<PalmRulesMeta>(endpoints.palmReading.meta),

  createRule: (body: PalmRuleCreateInput) =>
    api.post<PalmRule>(endpoints.palmReading.rules, body),

  updateRule: (id: string, body: PalmRuleUpdateInput) =>
    api.patch<PalmRule>(endpoints.palmReading.rule(id), body),

  deleteRule: (id: string) =>
    api.delete<{ id: string; deleted: boolean }>(endpoints.palmReading.rule(id)),

  seedRules: (force: boolean = false) =>
    api.post<{ created: number; updated: number; skipped: number }>(
      endpoints.palmReading.seed,
      undefined,
      { query: { force } },
    ),
};

// ------------------------------------------------------------ AI Astrologer Hub
export interface AIKnowledgeDocItem {
  id: string;
  title: string;
  category: string;
  source_file: string;
  snippet: string;
  created_at: string;
}

export interface AICustomRuleItem {
  id: string;
  rule_title: string;
  trigger_keywords: string[];
  category: string;
  response_bn: string;
  remedy_bn: string;
  priority: number;
  is_active: boolean;
  created_at: string;
}

export interface AIFeedbackItem {
  id: string;
  session_id: string;
  user_query: string;
  ai_response: string;
  rating: number;
  feedback_reason: string;
  reviewed_by_admin: boolean;
  admin_corrected_response: string | null;
  added_to_knowledge: boolean;
  created_at: string;
}

export const aiAdminApi = {
  getKnowledge: (params?: { category?: string; limit?: number; skip?: number }) =>
    api.get<{ total: number; docs: AIKnowledgeDocItem[] }>(endpoints.admin.aiKnowledge, { query: params }),

  seedKnowledge: () =>
    api.post<{ seeded_count: number }>(endpoints.admin.aiKnowledgeSeed),

  getRules: () =>
    api.get<AICustomRuleItem[]>(endpoints.admin.aiRules),

  createRule: (body: {
    rule_title: string;
    trigger_keywords: string[];
    category?: string;
    response_bn: string;
    remedy_bn?: string;
    priority?: number;
  }) => api.post<{ rule_id: string; status: string }>(endpoints.admin.aiRules, body),

  updateRule: (
    id: string,
    body: {
      rule_title?: string;
      trigger_keywords?: string[];
      category?: string;
      response_bn?: string;
      remedy_bn?: string;
      priority?: number;
      is_active?: boolean;
    },
  ) => api.patch<{ rule_id: string; status: string }>(endpoints.admin.aiRule(id), body),

  deleteRule: (id: string) =>
    api.delete<{ deleted: boolean }>(endpoints.admin.aiRule(id)),

  getFeedback: (limit?: number) =>
    api.get<AIFeedbackItem[]>(endpoints.admin.aiFeedback, { query: { limit } }),

  approveFeedback: (
    id: string,
    body: {
      admin_corrected_response: string;
      rule_title?: string;
      keywords?: string[];
    },
  ) => api.post<{ rule_id: string; status: string }>(endpoints.admin.aiFeedbackApprove(id), body),
};

export interface HeroCardConfig {
  title: string;
  subtitle: string;
  link: string;
  icon: string;
}

export interface TrustStatConfig {
  value: string;
  label: string;
}

export interface CinematicHeroSlideConfig {
  id?: string;
  photo: string;
  position?: string;
  thumb?: string;
  layout?: "one" | "two";
  title_en: string;
  title_bn: string;
  title_hi: string;
  heading_en?: string;
  heading_bn?: string;
  heading_hi?: string;
  description_en?: string;
  description_bn?: string;
  description_hi?: string;
}

export interface HeroSlideConfig {
  id?: string;
  title: string;
  subtitle: string;
  description?: string;
  cta_text: string;
  cta_link: string;
  badge_text: string;
  badge_rating?: string;
  image_url: string;
  bg_gradient?: string;
  border_color?: string;
}

export interface HomePageCMSData {
  cinematic_hero_slides?: CinematicHeroSlideConfig[];
  hero_slides?: HeroSlideConfig[];
  hero_eyebrow: string;
  hero_title_line1: string;
  hero_title_line2: string;
  hero_title_highlight: string;
  hero_description: string;
  hero_cta_primary_text: string;
  hero_cta_primary_link: string;
  hero_cta_secondary_text: string;
  hero_cta_secondary_link: string;
  hero_chakra_image_url: string;
  hero_chakra_speed_seconds: number;
  hero_chakra_enabled: boolean;
  hero_cards: HeroCardConfig[];
  trust_stats: TrustStatConfig[];
  services_eyebrow: string;
  services_title: string;
  services_description: string;
  how_it_works_badge: string;
  how_it_works_title: string;
  step1_title: string;
  step1_body: string;
  step2_title: string;
  step2_body: string;
  step3_title: string;
  step3_body: string;
  cta_badge: string;
  cta_title: string;
  cta_description: string;
  cta_primary_text: string;
  cta_primary_link: string;
  cta_secondary_text: string;
  cta_secondary_link: string;
}

export const cmsAdminApi = {
  getHomepage: () => api.get<HomePageCMSData>(endpoints.cms.homepage),
  updateHomepage: (body: Partial<HomePageCMSData>) =>
    api.put<HomePageCMSData>(endpoints.admin.cmsHomepage, body),
  resetHomepage: () =>
    api.post<HomePageCMSData>(endpoints.admin.cmsHomepageReset),
  uploadImage: async (file: File) => {
    const fd = new FormData();
    fd.append("file", file);
    return apiFetch<{ url: string; public_id: string }>(endpoints.admin.cmsUploadImage, {
      method: "POST",
      body: fd,
    });
  },
};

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

export interface ShopStoreReelItem {
  id: string;
  user_handle: string;
  user_name?: string | null;
  rating: number;
  quote: string;
  thumbnail_url: string;
  video_url?: string | null;
  likes_count: string;
  tagged_product_title?: string | null;
  tagged_product_price?: number | null;
  tagged_product_slug?: string | null;
  is_active: boolean;
}

export interface ShopBannerSettingsData {
  announcement_bar_text?: string | null;
  announcement_bar_link?: string | null;
  announcement_bar_active: boolean;
  hero_banners: ShopHeroBannerItem[];
  reels: ShopStoreReelItem[];
  // Store Policies, COD & Anti-Fraud Cashback Controls
  cod_enabled?: boolean;
  cashback_credit_timing?: "on_delivery" | "on_payment" | string;
  allow_user_cancellation?: boolean;
  cancellation_grace_hours?: number;
  refund_sla_days?: number;
  checkout_reservation_minutes?: number;
  cod_max_rto_allowed?: number;
  cod_blacklisted_phones?: string[];
  cashback_enabled?: boolean;
  cashback_percent?: number;
  free_shipping_threshold?: number;
  standard_shipping_fee?: number;
  // Threshold-based complimentary gift
  free_gift_enabled?: boolean;
  free_gift_min_cart_value?: number;
  free_gift_default_title?: string;
  free_gift_default_value?: number;
  free_gift_default_badge?: string;
  free_gift_default_image_url?: string | null;
  // Company & GST Profile for Invoices
  company_legal_name?: string;
  company_trade_name?: string;
  company_address?: string;
  company_state?: string;
  company_state_code?: string;
  company_phone?: string;
  company_email?: string;
  company_website?: string;
  company_pan?: string | null;
  company_gstin?: string | null;
  invoice_prefix?: string;
  invoice_footer_notes?: string;
}


export interface PasskeyInfo {
  id: string;
  credential_id: string;
  device_name: string;
  transports: string[];
  created_at: string;
  last_used_at: string | null;
}

export const passkeyApi = {
  getRegisterOptions: () => api.post<any>(endpoints.passkeys.registerOptions),
  verifyRegistration: (body: { credential: any; device_name?: string }) =>
    api.post<PasskeyInfo>(endpoints.passkeys.registerVerify, body),
  listMine: () => api.get<PasskeyInfo[]>(endpoints.passkeys.mine),
  delete: (id: string) => api.delete<{ deleted: boolean }>(endpoints.passkeys.delete(id)),
  getLoginOptions: (body?: { email?: string }) =>
    api.post<any>(endpoints.passkeys.loginOptions, body || {}, { auth: false }),
  verifyLogin: (body: { credential: any }) =>
    api.post<AuthResult>(endpoints.passkeys.loginVerify, body, { auth: false }),
};

export interface ShopCoupon {
  id: string;
  code: string;
  title: string;
  description?: string | null;
  discount_type: "percentage" | "flat";
  discount_value: number;
  min_order_amount: number;
  max_discount_amount?: number | null;
  usage_limit?: number | null;
  usage_count: number;
  per_user_limit: number;
  first_order_only: boolean;
  is_highlighted: boolean;
  start_date?: string | null;
  expiry_date?: string | null;
  is_active: boolean;
  is_valid_now: boolean;
  created_at: string;
  updated_at: string;
}

export interface ShopCouponInput {
  code?: string;
  title: string;
  description?: string | null;
  discount_type: "percentage" | "flat";
  discount_value: number;
  min_order_amount?: number;
  max_discount_amount?: number | null;
  usage_limit?: number | null;
  per_user_limit?: number;
  first_order_only?: boolean;
  is_highlighted?: boolean;
  start_date?: string | null;
  expiry_date?: string | null;
  is_active?: boolean;
}

export const shopAdminApi = {
  uploadImage: async (file: File) => {
    const fd = new FormData();
    fd.append("file", file);
    return apiFetch<{ url: string; public_id: string; format: string }>(
      endpoints.admin.shop.uploadImage,
      {
        method: "POST",
        body: fd,
      }
    );
  },

  listCategories: (includeInactive = true) =>
    api.get<ShopProductCategory[]>(endpoints.admin.shop.categories, {
      query: { include_inactive: includeInactive },
    }),

  createCategory: (body: ShopProductCategoryCreate) =>
    api.post<ShopProductCategory>(endpoints.admin.shop.categories, body),

  updateCategory: (id: string, body: Partial<ShopProductCategoryCreate>) =>
    api.put<ShopProductCategory>(endpoints.admin.shop.category(id), body),

  deleteCategory: (id: string) =>
    api.delete<{ deleted: boolean }>(endpoints.admin.shop.category(id)),

  listProducts: (params?: {
    search?: string;
    category_id?: string;
    ruling_planet?: string;
    stock_status?: string;
    is_active?: boolean;
    is_featured?: boolean;
    include_deleted?: boolean;
    archived_only?: boolean;
    page?: number;
    limit?: number;
    sort_by?: string;
  }) =>
    api.get<ShopProductListResponse>(endpoints.admin.shop.products, {
      query: params,
    }),

  getProduct: (id: string) =>
    api.get<ShopProduct>(endpoints.admin.shop.product(id)),

  createProduct: (body: ShopProductInput) =>
    api.post<ShopProduct>(endpoints.admin.shop.products, body),

  updateProduct: (id: string, body: Partial<ShopProductInput>) =>
    api.put<ShopProduct>(endpoints.admin.shop.product(id), body),

  deleteProduct: (id: string, hardDelete: boolean = false) =>
    api.delete<{ deleted: boolean; mode: string; message: string }>(
      endpoints.admin.shop.product(id),
      { query: { hard_delete: hardDelete } }
    ),

  restoreProduct: (id: string) =>
    api.post<ShopProduct>(endpoints.admin.shop.productRestore(id)),

  cleanupOrphanedImages: (dryRun: boolean = false) =>
    api.post<CloudinaryOrphanCleanupReport>(
      endpoints.admin.shop.cleanupOrphanedImages,
      {},
      { query: { dry_run: dryRun } }
    ),

  updateStock: (id: string, body: StockUpdatePayload) =>
    api.patch<ShopProduct>(endpoints.admin.shop.productStock(id), body),

  getInventorySummary: () =>
    api.get<ShopInventorySummary>(endpoints.admin.shop.inventory),

  getBannerSettings: () =>
    api.get<ShopBannerSettings>(endpoints.admin.shop.banners),

  updateBannerSettings: (body: Partial<ShopBannerSettings>) =>
    api.put<ShopBannerSettings>(endpoints.admin.shop.banners, body),

  listOrders: (params?: {
    status?: string;
    payment_status?: string;
    refund_status?: string;
    search?: string;
    page?: number;
    limit?: number;
  }) =>
    api.get<{ items: any[]; total: number; page: number; limit: number; pages: number }>(
      endpoints.admin.shop.orders,
      { query: params }
    ),

  getOrder: (id: string) =>
    api.get<any>(endpoints.admin.shop.order(id)),

  updateOrder: (id: string, body: {
    order_status?: string;
    courier_partner?: string;
    tracking_id?: string;
    tracking_url?: string;
    estimated_delivery_date?: string;
    notes?: string;
    consecration_certificate_url?: string;
  }) =>
    api.patch<any>(endpoints.admin.shop.order(id), body),

  cancelOrder: (id: string, reason?: string) =>
    api.post<any>(endpoints.admin.shop.cancelOrder(id), {}, { query: { reason } }),

  completeRefund: (id: string, body?: { transaction_id?: string; notes?: string }) =>
    api.post<any>(endpoints.admin.shop.completeRefund(id), body || {}),

  resendInvoiceEmail: (id: string) =>
    api.post<{ success: boolean; message: string; order_number: string; invoice_number: string }>(
      endpoints.admin.shop.resendInvoiceEmail(id),
      {}
    ),

  sweepAbandonedInventory: () =>
    api.post<{ restored_orders_count: number }>(endpoints.admin.shop.sweepAbandonedInventory, {}),

  listCoupons: (params?: { search?: string; is_active?: boolean; page?: number; limit?: number }) =>
    api.get<{ items: ShopCoupon[]; total: number; page: number; limit: number; pages: number }>(
      endpoints.admin.shop.coupons,
      { query: params }
    ),

  createCoupon: (body: ShopCouponInput) =>
    api.post<ShopCoupon>(endpoints.admin.shop.coupons, body),

  getCoupon: (id: string) =>
    api.get<ShopCoupon>(endpoints.admin.shop.coupon(id)),

  updateCoupon: (id: string, body: Partial<ShopCouponInput>) =>
    api.put<ShopCoupon>(endpoints.admin.shop.coupon(id), body),

  deleteCoupon: (id: string) =>
    api.delete<{ deleted: boolean }>(endpoints.admin.shop.coupon(id)),

  toggleCouponActive: (id: string) =>
    api.patch<ShopCoupon>(endpoints.admin.shop.toggleCoupon(id), {}),

  listReviews: (params?: {
    page?: number;
    limit?: number;
    rating?: number;
    is_hidden?: boolean;
    product_id?: string;
    search?: string;
  }) =>
    api.get<AdminProductReviewListResponse>(endpoints.admin.shop.reviews, {
      query: params,
    }),

  moderateReview: (id: string, body: { is_hidden: boolean; hidden_reason?: string }) =>
    api.patch<ProductReviewItem>(endpoints.admin.shop.moderateReview(id), body),

  deleteReview: (id: string) =>
    api.delete<{ deleted: boolean }>(endpoints.admin.shop.deleteReview(id)),

  getOrderInvoice: (id: string) =>
    api.get<any>(endpoints.admin.shop.orderInvoice(id)),

  getOrderInvoiceHtmlUrl: (id: string, autoPrint: boolean = false) =>
    `${endpoints.admin.shop.orderInvoiceHtml(id)}?print=${autoPrint}`,
};

export interface ProductReviewItem {
  id: string;
  product_id: string;
  product_slug: string;
  user_id: string;
  order_id: string;
  rating: number;
  title: string | null;
  comment: string;
  images: string[];
  is_verified_buyer: boolean;
  author_name: string;
  author_avatar: string | null;
  helpful_count: number;
  is_hidden: boolean;
  created_at: string;
  updated_at: string;
}

export interface AdminProductReviewListResponse {
  items: ProductReviewItem[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}




/** Report Store: personalised PDF reports sold for rupees. */
export const reportStoreAdminApi = {
  listProducts: () => api.get<AdminReportProduct[]>(endpoints.reportStore.products),

  updateProduct: (slug: string, body: AdminReportProductUpdate) =>
    api.patch<AdminReportProduct>(endpoints.reportStore.product(slug), body),

  listOrders: (params: { status?: ReportOrderStatus | ""; q?: string; page?: number; limit?: number }) =>
    api.get<{ items: AdminReportOrder[]; meta: PageMeta }>(endpoints.reportStore.orders, {
      query: {
        page: params.page ?? 1,
        limit: params.limit ?? 25,
        ...(params.status ? { status: params.status } : {}),
        ...(params.q?.trim() ? { q: params.q.trim() } : {}),
      },
    }),

  orderAction: (id: string, action: "reconcile" | "regenerate" | "resend-email") =>
    api.post<AdminReportOrder>(endpoints.reportStore.action(id, action)),

  refund: (id: string, reason: string) =>
    api.post<AdminReportOrder>(endpoints.reportStore.action(id, "refund"), { reason }),
};

export const courseAdminApi = {
  listCourses: (params?: { limit?: number; skip?: number }) =>
    api.get<CourseAdminItem[]>(endpoints.admin.courses.list, { query: params }),

  getCourse: (id: string) =>
    api.get<any>(endpoints.admin.courses.detail(id)),

  createCourse: (body: CourseAdminInput) =>
    api.post<{ id: string; slug: string; message: string }>(endpoints.admin.courses.create, body),

  uploadThumbnail: async (file: File) => {
    const fd = new FormData();
    fd.append("file", file);
    return apiFetch<{ url: string; public_id: string; format: string }>(
      endpoints.admin.courses.uploadThumbnail,
      {
        method: "POST",
        body: fd,
      }
    );
  },

  updateCourse: (id: string, body: Partial<CourseAdminInput>) =>
    api.put<{ id: string; message: string }>(endpoints.admin.courses.update(id), body),

  deleteCourse: (id: string) =>
    api.delete<{ message: string }>(endpoints.admin.courses.delete(id)),

  createSection: (courseId: string, body: { title: string; order: number; description?: string }) =>
    api.post<{ id: string; title: string; order: number }>(endpoints.admin.courses.sections(courseId), body),

  updateSection: (courseId: string, sectionId: string, body: { title?: string; order?: number; description?: string }) =>
    api.put<{ id: string; title: string; order: number }>(endpoints.admin.courses.section(courseId, sectionId), body),

  deleteSection: (courseId: string, sectionId: string) =>
    api.delete<{ message: string }>(endpoints.admin.courses.section(courseId, sectionId)),

  createLesson: (courseId: string, body: {
    section_id: string;
    title: string;
    order: number;
    duration_minutes: number;
    video_provider: string;
    video_id: string;
    library_id?: string;
    is_free_preview?: boolean;
    summary?: string;
    notes_markdown?: string;
    resources?: { title: string; url: string; type: string }[];
  }) =>
    api.post<{ id: string; title: string; order: number }>(endpoints.admin.courses.lessons(courseId), body),

  updateLesson: (courseId: string, lessonId: string, body: Record<string, any>) =>
    api.put<{ id: string; title: string; order: number }>(endpoints.admin.courses.lesson(courseId, lessonId), body),

  deleteLesson: (courseId: string, lessonId: string) =>
    api.delete<{ message: string }>(endpoints.admin.courses.lesson(courseId, lessonId)),

  createBunnyVideo: (title: string) =>
    api.post<BunnyVideoPlaceholder>(endpoints.admin.courses.createBunnyVideo, { title }),

  getQuestions: (params?: {
    course_id?: string;
    lesson_id?: string;
    status?: string;
    search?: string;
    limit?: number;
    skip?: number;
  }) =>
    api.get<AdminCourseQuestionListResponse>(endpoints.admin.courses.questions, { query: params }),

  getVideoPreview: (videoId: string, libraryId?: string) =>
    api.get<{ video_id: string; embed_url: string }>(
      endpoints.admin.courses.videoPreview(videoId),
      { query: { library_id: libraryId } }
    ),

  answerQuestion: (questionId: string, body: { content: string; mark_resolved?: boolean }) =>
    api.post<AdminCourseQuestionAnswer>(endpoints.admin.courses.answerQuestion(questionId), body),

  updateQuestion: (
    questionId: string,
    body: { is_resolved?: boolean; is_pinned?: boolean; is_hidden?: boolean }
  ) =>
    api.patch<{ message: string }>(endpoints.admin.courses.updateQuestion(questionId), body),

  deleteQuestion: (questionId: string) =>
    api.delete<{ message: string }>(endpoints.admin.courses.deleteQuestion(questionId)),

  deleteAnswer: (questionId: string, answerId: string) =>
    api.delete<{ message: string }>(endpoints.admin.courses.deleteAnswer(questionId, answerId)),

  listOrders: (params?: {
    status?: string;
    course_id?: string;
    search?: string;
    page?: number;
    limit?: number;
  }) =>
    api.get<AdminCourseOrderListResponse>(endpoints.admin.courses.orders, {
      query: params,
    }),

  reconcileOrder: (orderId: string) =>
    api.post<AdminCourseOrder>(endpoints.admin.courses.reconcileOrder(orderId)),

  listEnrollments: (params?: {
    course_id?: string;
    search?: string;
    page?: number;
    limit?: number;
  }) =>
    api.get<AdminCourseEnrollmentListResponse>(endpoints.admin.courses.enrollments, {
      query: params,
    }),

  grantEnrollment: (courseId: string, body: AdminManualEnrollInput) =>
    api.post<AdminCourseEnrollment>(
      endpoints.admin.courses.courseEnrollments(courseId),
      body
    ),

  revokeEnrollment: (courseId: string, enrollmentId: string) =>
    api.delete<{ message: string }>(
      endpoints.admin.courses.revokeEnrollment(courseId, enrollmentId)
    ),

  getCourseLearners: (
    courseId: string,
    params?: {
      search?: string;
      progress_status?: string;
      sort_by?: string;
      page?: number;
      limit?: number;
    }
  ) =>
    api.get<AdminCourseLearnersResponse>(
      endpoints.admin.courses.courseLearners(courseId),
      { query: params }
    ),

  getLearnerProgress: (courseId: string, userId: string) =>
    api.get<AdminCourseLearnerDetail>(
      endpoints.admin.courses.courseLearnerProgress(courseId, userId)
    ),

  updateEnrollmentValidity: (
    courseId: string,
    enrollmentId: string,
    body: AdminEnrollmentValidityInput
  ) =>
    api.patch<AdminCourseEnrollment>(
      endpoints.admin.courses.updateEnrollmentValidity(courseId, enrollmentId),
      body
    ),

  updateEnrollmentValidityGlobal: (
    enrollmentId: string,
    body: AdminEnrollmentValidityInput
  ) =>
    api.patch<AdminCourseEnrollment>(
      endpoints.admin.courses.updateEnrollmentValidityGlobal(enrollmentId),
      body
    ),

  reconcileCertificates: () =>
    api.post<{
      total_enrollments_checked?: number;
      completed_enrollments?: number;
      certificates_reconciled_and_updated?: number;
    }>(endpoints.admin.courses.reconcileCertificates, {}),
};

// ------------------------------------------------------------------- Purohit Types & APIs
export interface PurohitPujaItem {
  id: string;
  puja_name: string;
  description: string;
  duration_minutes: number;
  price_inr: number;
  samagri_notes?: string | null;
  is_active: boolean;
  created_at: string;
}

export interface PurohitData {
  id: string;
  user_id: string;
  display_name: string;
  slug: string;
  title: string;
  bio?: string | null;
  avatar_url?: string | null;
  phone?: string;
  email?: string;
  address?: string | null;
  city?: string | null;
  state?: string | null;
  pincode?: string | null;
  experience_years: number;
  languages: string[];
  is_online: boolean;
  is_verified: boolean;
  is_busy?: boolean;
  last_seen_at?: string | null;
  busy_booking_id?: string | null;
  available_days?: string[];
  available_slots?: string[];
  weekly_schedule?: Record<string, string[]>;
  pujas: PurohitPujaItem[];
  rating: number;
  total_pujas_performed: number;
  starting_price_inr: number;
  created_at?: string;
}

export interface PurohitCreatedData extends PurohitData {
  temporary_password: string;
  email_sent: boolean;
}

export interface PujaBookingData {
  id: string;
  booking_number: string;
  user_id: string;
  user_name: string;
  user_phone: string;
  purohit_id: string;
  purohit_user_id?: string | null;
  purohit_name: string;
  puja_item_id: string;
  puja_name: string;
  puja_duration_minutes: number;
  amount_inr: number;
  sankalpa_name: string;
  sankalpa_gotra: string;
  sankalpa_nakshatra?: string | null;
  sankalpa_wish?: string | null;
  room_id: string;
  zego_app_id?: number;
  zego_token?: string | null;
  status:
    | "pending"
    | "awaiting_acceptance"
    | "awaiting_payment"
    | "confirmed"
    | "in_progress"
    | "completed"
    | "declined"
    | "cancelled"
    | "expired";
  payment_status: "pending" | "paid" | "failed" | "refunded";
  payment_method?: string;
  started_at?: string | null;
  accepted_at?: string | null;
  accept_expires_at?: string | null;
  payment_expires_at?: string | null;
  purohit_join_deadline_at?: string | null;
  purohit_joined_at?: string | null;
  devotee_joined_at?: string | null;
  expires_at?: string | null;
  completed_at?: string | null;
  declined_at?: string | null;
  cancel_reason?: string | null;
  refund_id?: string | null;
  refunded_at?: string | null;
  created_at: string;
}

export interface ApiResponse<T> {
  success?: boolean;
  message?: string;
  data: T;
}

export interface PurohitApplicationData {
  id: string;
  application_number: string;
  full_name: string;
  email: string;
  phone: string;
  age?: number | null;
  address?: string | null;
  city: string;
  state: string;
  pincode?: string | null;
  vedic_shakha: string;
  specializations: string[];
  experience_years: number;
  languages: string[];
  bio?: string | null;
  avatar_url?: string | null;
  identity_proof_url?: string | null;
  bank_account_number?: string | null;
  bank_ifsc?: string | null;
  bank_account_holder?: string | null;
  upi_id?: string | null;
  status: "pending" | "approved" | "rejected";
  rejection_reason?: string | null;
  reviewed_at?: string | null;
  approved_user_id?: string | null;
  approved_purohit_id?: string | null;
  created_at: string;
  updated_at: string;
}

export interface PurohitApplicationApprovalResult {
  application_id: string;
  user_id: string;
  purohit_id: string;
  display_name: string;
  email: string;
  temporary_password: string;
  email_sent: boolean;
  dashboard_url: string;
  message: string;
}

export const adminPurohitApi = {
  list: (params?: { limit?: number; offset?: number }) =>
    api.get<PurohitData[]>("/admin/purohits", { query: params }),
  create: (body: any) =>
    api.post<PurohitCreatedData>("/admin/purohits", body),
  get: (id: string) =>
    api.get<PurohitData>(`/admin/purohits/${id}`),
  update: (id: string, body: any) =>
    api.put<PurohitData>(`/admin/purohits/${id}`, body),
  delete: (id: string) =>
    api.delete<{ message: string }>(`/admin/purohits/${id}`),
  listApplications: (params?: { status?: string; search?: string; limit?: number; offset?: number }) =>
    api.get<PurohitApplicationData[]>("/admin/purohits/applications", { query: params }),
  getApplication: (id: string) =>
    api.get<PurohitApplicationData>(`/admin/purohits/applications/${id}`),
  approveApplication: (id: string) =>
    api.post<PurohitApplicationApprovalResult>(`/admin/purohits/applications/${id}/approve`),
  rejectApplication: (id: string, body: { reason?: string }) =>
    api.post<PurohitApplicationData>(`/admin/purohits/applications/${id}/reject`, body),
  uploadAvatar: async (file: File, previousUrl?: string | null) => {
    const fd = new FormData();
    fd.append("file", file);
    if (previousUrl) {
      fd.append("previous_avatar_url", previousUrl);
    }
    return apiFetch<{ url: string; public_id: string; format: string }>(
      endpoints.admin.purohits.uploadAvatar,
      {
        method: "POST",
        body: fd,
      }
    );
  },
  deleteAvatar: async (url: string) => {
    return api.post<{ deleted: boolean }>(
      `${endpoints.admin.purohits.deleteAvatar}?url=${encodeURIComponent(url)}`
    );
  },
};

export const purohitPortalApi = {
  getMyProfile: () =>
    api.get<PurohitData>("/purohits/me/profile"),
  uploadAvatar: async (file: File) => {
    const fd = new FormData();
    fd.append("file", file);
    return apiFetch<PurohitData>(
      "/purohits/me/avatar",
      {
        method: "POST",
        body: fd,
      }
    );
  },
  setAvailability: (
    payload:
      | {
          is_online: boolean;
          available_days?: string[];
          available_slots?: string[];
          weekly_schedule?: Record<string, string[]>;
        }
      | boolean
  ) => {
    const body = typeof payload === "boolean" ? { is_online: payload } : payload;
    return api.put<PurohitData>("/purohits/me/availability", body);
  },
  getAvailability: () =>
    api.get<PurohitData>("/purohits/me/availability"),
  addPuja: (body: {
    puja_name: string;
    description: string;
    duration_minutes: number;
    price_inr: number;
    samagri_notes?: string | null;
    is_active?: boolean;
  }) => api.post<PurohitPujaItem>("/purohits/me/pujas", body),
  updatePuja: (pujaId: string, body: any) =>
    api.put<PurohitPujaItem>(`/purohits/me/pujas/${pujaId}`, body),
  deletePuja: (pujaId: string) =>
    api.delete<{ message: string }>(`/purohits/me/pujas/${pujaId}`),
  getMyBookings: () =>
    api.get<PujaBookingData[]>("/purohits/me/bookings"),
  getMyBookingsPage: (cursor?: string | null) =>
    api.getPage<PujaBookingData>("/purohits/me/bookings", { cursor }),
  getActiveBooking: () =>
    api.get<PujaBookingData | null>("/purohits/me/bookings/active"),
  acceptBooking: (bookingId: string) =>
    api.post<PujaBookingData>(`/purohits/bookings/${bookingId}/accept`),
  declineBooking: (bookingId: string, reason?: string) =>
    api.post<PujaBookingData>(`/purohits/bookings/${bookingId}/decline`, reason ? { reason } : {}),
  completeBooking: (bookingId: string) =>
    api.post<PujaBookingData>(`/purohits/bookings/${bookingId}/complete`),
  getRoomToken: (bookingId: string) =>
    api.get<PujaBookingData>(`/purohits/bookings/${bookingId}/token`),
  goOffline: () =>
    api.post<{ message: string }>("/purohits/me/presence/offline"),
};

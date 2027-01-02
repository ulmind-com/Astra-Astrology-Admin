/** Notifications on people's phones. */

export type PushKind = "daily" | "tithi" | "chart";
export type PushLanguage = "en" | "bn" | "hi";

export interface PushKindSettings {
  enabled: boolean;
  /** "HH:MM", by the clock of each phone. */
  time: string;
}

export interface PushSettings extends Record<PushKind, PushKindSettings> {
  tithi_all: boolean;
  max_per_day: number;
  updated_at: string | null;
}

export type PushSettingsPatch = Partial<
  Record<`${PushKind}_enabled`, boolean> & Record<`${PushKind}_time`, string>
> & { tithi_all?: boolean; max_per_day?: number };

export interface PushOverview {
  /** Whether the server can reach Firebase. */
  ready: boolean;
  settings: PushSettings;
  audience: {
    phones: number;
    guests: number;
    people: number;
    with_sign: number;
    with_chart: number;
    switched_off: number;
    /** Phones an admin's own message goes to. */
    reach: number;
    iphones_waiting: number;
  };
  runs: { day: string; kind: PushKind; sent: number; failed: number; waiting: number }[];
  messages: PushMessage[];
}

export interface PushText {
  title: string;
  body: string;
}

export interface PushPreview {
  name: string | null;
  sign: string | null;
  items: {
    kind: PushKind;
    /** The day asked about, or the next one with something to say. */
    day: string | null;
    text: Partial<Record<PushLanguage, PushText>>;
  }[];
}

export interface PushTestResult extends PushText {
  phones: number;
  sent: number;
  error: string | null;
}

/** The pages of the App a message may open. */
export type PushPage =
  | "app"
  | "horoscope"
  | "panchang"
  | "festivals"
  | "kundli"
  | "matching"
  | "numerology"
  | "vastu"
  | "astrologers"
  | "ai_astrologer"
  | "purohits"
  | "reports"
  | "shop"
  | "courses"
  | "wallet";

export interface PushMessageInput {
  text: Partial<Record<PushLanguage, PushText>>;
  page: PushPage;
}

/** A message an admin wrote for everyone. */
export interface PushMessage extends PushMessageInput {
  id: string;
  status: "sending" | "done";
  sent: number;
  failed: number;
  by: string | null;
  created_at: string;
}

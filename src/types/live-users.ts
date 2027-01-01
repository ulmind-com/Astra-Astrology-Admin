/** Who is on the website and the App right now. */

export type LiveSource = "website" | "android" | "ios";

export interface LiveCount {
  total: number;
  signed_in: number;
  guests: number;
}

export interface LiveHour {
  /** 0-23, India time. */
  hour: number;
  peak_total: number;
  peak_website: number;
  peak_app: number;
}

export interface LiveUsers extends LiveCount {
  website: LiveCount;
  app: LiveCount & { android: number; ios: number };
  /** Newest first; the server sends at most 100. */
  users: { id: string; name: string; on: LiveSource[]; since: string }[];
  today: { peak_total: number; peak_at: string | null; hours: LiveHour[] };
  as_of: string;
}

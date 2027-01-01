"use client";

import { useQuery } from "@tanstack/react-query";
import { ChevronDown, Globe2, RefreshCw, Smartphone } from "lucide-react";
import * as React from "react";

import { Avatar } from "@/components/ui";
import { adminApi } from "@/lib/api";
import { cn } from "@/lib/utils";
import type { LiveHour, LiveSource } from "@/types/live-users";

const REFRESH_MS = 10_000;
const PLACE: Record<LiveSource, string> = {
  website: "Website",
  android: "Android app",
  ios: "iPhone app",
};

const clock = new Intl.DateTimeFormat("en-IN", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});
const indiaHour = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  hourCycle: "h23",
  timeZone: "Asia/Kolkata",
});

function hourLabel(hour: number): string {
  const h = hour % 24;
  return `${h % 12 || 12} ${h < 12 ? "AM" : "PM"}`;
}

function stay(since: string, now: string): string {
  const minutes = Math.max(0, Math.floor((Date.parse(now) - Date.parse(since)) / 60_000));
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min`;
  return `${Math.floor(minutes / 60)} h ${minutes % 60} min`;
}

/** How many people are on the website and the App, refreshed by itself. */
export function LiveNow({ enabled }: { enabled: boolean }) {
  const [open, setOpen] = React.useState(false);
  const { data, isPending, isError, isFetching, refetch } = useQuery({
    queryKey: ["admin", "live-users"],
    queryFn: adminApi.liveUsers,
    enabled,
    refetchInterval: REFRESH_MS,
    staleTime: REFRESH_MS / 2,
  });

  return (
    <section
      aria-labelledby="live-now-title"
      className="rounded-[28px] border border-slate-100/90 bg-white p-5 shadow-[0_12px_32px_rgba(20,25,45,0.03)] sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id="live-now-title"
          className="flex items-center gap-2.5 font-display text-lg font-bold text-slate-900"
        >
          <span className="relative flex size-2.5" aria-hidden>
            {data && !isError && (
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70 motion-reduce:hidden" />
            )}
            <span
              className={cn(
                "relative inline-flex size-2.5 rounded-full",
                data && !isError ? "bg-emerald-500" : "bg-slate-300",
              )}
            />
          </span>
          Live now
        </h2>
        {data && (
          <p className="text-[13px] font-medium text-slate-500">
            {isError ? "Not updating. Last checked" : "Updated"}{" "}
            {clock.format(new Date(data.as_of))}
          </p>
        )}
      </div>

      {!data ? (
        <div className="mt-4 flex min-h-[132px] items-center justify-center rounded-2xl bg-slate-50 px-4 text-center text-sm font-medium text-slate-500">
          {isPending && !isError ? (
            "Counting people…"
          ) : (
            <span className="flex flex-wrap items-center justify-center gap-3">
              Could not load the live numbers.
              <button
                type="button"
                onClick={() => void refetch()}
                disabled={isFetching}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-700 disabled:opacity-60"
              >
                <RefreshCw className={cn("size-3.5", isFetching && "animate-spin")} />
                Try again
              </button>
            </span>
          )}
        </div>
      ) : (
        <>
          <div className="mt-4 grid gap-4 lg:grid-cols-12">
            <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:col-span-7">
              <Tile
                label="Total"
                value={data.total}
                lines={[`${data.signed_in} logged in`, `${data.guests} guests`]}
                strong
              />
              <Tile
                label="Website"
                icon={<Globe2 className="size-4" />}
                value={data.website.total}
                lines={[
                  `${data.website.signed_in} logged in`,
                  `${data.website.guests} guests`,
                ]}
              />
              <Tile
                label="App"
                icon={<Smartphone className="size-4" />}
                value={data.app.total}
                lines={[`${data.app.android} Android`, `${data.app.ios} iPhone`]}
              />
            </div>
            <Today
              className="lg:col-span-5"
              peak={data.today.peak_total}
              peakAt={data.today.peak_at}
              hours={data.today.hours}
              nowHour={Number(indiaHour.format(new Date(data.as_of)))}
              live={data.total}
            />
          </div>

          <div className="mt-4 border-t border-slate-100 pt-3">
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="live-now-people"
              className="flex min-h-10 w-full cursor-pointer items-center justify-between gap-3 text-left text-sm font-semibold text-slate-700"
            >
              Who is logged in ({data.signed_in})
              <ChevronDown
                className={cn("size-4 text-slate-500 transition-transform", open && "rotate-180")}
              />
            </button>
            {open && (
              <div id="live-now-people" className="mt-2">
                {data.users.length === 0 ? (
                  <p className="py-3 text-sm text-slate-500">Nobody is logged in right now.</p>
                ) : (
                  <ul className="grid max-h-80 grid-cols-1 gap-x-6 overflow-y-auto px-0.5 sm:grid-cols-2 xl:grid-cols-3">
                    {data.users.map((user) => (
                      <li key={user.id} className="flex min-w-0 items-center gap-3 py-2">
                        <Avatar name={user.name} size="sm" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold text-slate-800">
                            {user.name}
                          </span>
                          <span className="block truncate text-[13px] text-slate-500">
                            {user.on.map((place) => PLACE[place]).join(" and ")} ·{" "}
                            {stay(user.since, data.as_of)}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                {data.signed_in > data.users.length && (
                  <p className="pt-2 text-[13px] text-slate-500">
                    Showing the newest {data.users.length}.
                  </p>
                )}
                <p className="pt-2 text-[13px] text-slate-500">
                  Someone using both the website and the App counts once in the total. Guests
                  are not logged in, so each open tab counts as one.
                </p>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}

function Tile({
  label,
  value,
  lines,
  icon,
  strong = false,
}: {
  label: string;
  value: number;
  lines: [string, string];
  icon?: React.ReactNode;
  strong?: boolean;
}) {
  return (
    <div className={cn("min-w-0 rounded-2xl p-3 sm:p-4", strong ? "bg-emerald-50" : "bg-slate-50")}>
      <p className="flex items-center gap-1.5 text-[13px] font-semibold text-slate-600">
        {icon}
        {label}
      </p>
      <p className="mt-1.5 font-display text-3xl font-black leading-none tabular-nums sm:text-4xl text-slate-900">
        {value}
      </p>
      <p className="mt-2.5 text-[13px] font-medium leading-5 text-slate-600">
        {lines[0]}
        <br />
        {lines[1]}
      </p>
    </div>
  );
}

function Today({
  peak,
  peakAt,
  hours,
  nowHour,
  live,
  className,
}: {
  peak: number;
  peakAt: string | null;
  hours: LiveHour[];
  nowHour: number;
  live: number;
  className?: string;
}) {
  const [picked, setPicked] = React.useState<number | null>(null);
  const byHour = new Map(hours.map((h) => [h.hour, h]));
  const count = (hour: number) =>
    Math.max(byHour.get(hour)?.peak_total ?? 0, hour === nowHour ? live : 0);
  const top = Math.max(1, peak);
  const shown = picked === null ? null : byHour.get(picked);

  return (
    <div className={cn("flex flex-col rounded-2xl bg-slate-50 p-4", className)}>
      <p className="min-h-10 text-[13px] font-medium leading-5 text-slate-600" aria-live="polite">
        {picked !== null ? (
          <>
            <b className="font-semibold text-slate-900">
              {hourLabel(picked)} to {hourLabel(picked + 1)}
              {picked <= nowHour && `: ${count(picked)} at most`}
            </b>
            <br />
            {shown
              ? `Website ${shown.peak_website}, App ${shown.peak_app} at their busiest`
              : picked > nowHour
                ? "Still to come"
                : "No record for this hour"}
          </>
        ) : (
          <>
            <b className="font-semibold text-slate-900">Most at one time today: {peak}</b>
            <br />
            {peak > 0 && peakAt ? `At ${clock.format(new Date(peakAt))}` : "Nobody yet today"}
          </>
        )}
      </p>
      <div
        className="mt-3 flex h-20 items-stretch"
        onPointerLeave={() => setPicked(null)}
        role="group"
        aria-label="Most people at one time, for each hour of today"
      >
        {Array.from({ length: 24 }, (_, hour) => (
          <button
            key={hour}
            type="button"
            onPointerEnter={() => setPicked(hour)}
            onFocus={() => setPicked(hour)}
            onBlur={() => setPicked(null)}
            aria-label={`${hourLabel(hour)}: ${count(hour)}`}
            className="flex flex-1 items-end px-px outline-none"
          >
            <span
              style={{ height: `${Math.max(3, (count(hour) / top) * 100)}%` }}
              className={cn(
                "w-full rounded-t-[4px] transition-[height] duration-500 motion-reduce:transition-none",
                count(hour) === 0
                  ? "bg-slate-200"
                  : hour === nowHour
                    ? "bg-emerald-500"
                    : "bg-amber-400",
                picked === hour && "ring-2 ring-slate-500",
              )}
            />
          </button>
        ))}
      </div>
      <div className="mt-1.5 flex justify-between text-xs font-medium text-slate-500" aria-hidden>
        <span>12 AM</span>
        <span>6 AM</span>
        <span>12 PM</span>
        <span>6 PM</span>
        <span>12 AM</span>
      </div>
    </div>
  );
}

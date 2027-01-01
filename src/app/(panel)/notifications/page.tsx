"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BellRing, CalendarHeart, Orbit, Send, Sparkles, Sun } from "lucide-react";
import * as React from "react";
import { toast } from "sonner";

import { PanelHeader } from "@/components/layout/panel-shell";
import {
  Alert,
  Button,
  Card,
  CardBody,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Field,
  Input,
  LoadingBlock,
  Select,
  Switch,
} from "@/components/ui";
import { adminPushApi } from "@/lib/api";
import { ApiError } from "@/lib/api/client";
import { cn, formatDate, formatNumber } from "@/lib/utils";
import { useRequireAuth } from "@/providers/auth-provider";
import type {
  PushKind,
  PushLanguage,
  PushOverview,
  PushSettings,
  PushSettingsPatch,
} from "@/types/push";

const KINDS: {
  id: PushKind;
  label: string;
  about: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "daily",
    label: "Daily horoscope",
    about: "Every day. Each person's own sign, worked out from their birth details.",
    Icon: Sun,
  },
  {
    id: "tithi",
    label: "Holy days and festivals",
    about: "Only on those days: when the tithi starts and ends, puja time and what to do.",
    Icon: CalendarHeart,
  },
  {
    id: "chart",
    label: "Own chart",
    about:
      "Now and then: a new dasha, a planet changing sign, Chandrashtama, birth star day or a remedy.",
    Icon: Orbit,
  },
];
const LABEL = Object.fromEntries(KINDS.map((k) => [k.id, k.label])) as Record<PushKind, string>;

const SHORT: Record<PushKind, string> = {
  daily: "Daily horoscope",
  tithi: "Holy day",
  chart: "Own chart",
};

const LANGUAGES: { id: PushLanguage; label: string }[] = [
  { id: "bn", label: "বাংলা" },
  { id: "hi", label: "हिन्दी" },
  { id: "en", label: "English" },
];

const SIGNS = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces",
];

/** "08:30" as "8:30 AM": what the time picker shows depends on the computer. */
function spoken(time: string): string {
  const [hour, minute] = time.split(":").map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`;
}

export default function NotificationsPage() {
  const { ready } = useRequireAuth({ roles: ["admin", "super_admin"], signInPath: "/login" });
  const { data, isLoading, error } = useQuery({
    queryKey: ["admin", "push"],
    queryFn: adminPushApi.get,
    enabled: ready,
  });

  return (
    <>
      <PanelHeader
        title="Phone notifications"
        description="What people with the App see on their phone, in their own language."
      />
      {error ? (
        <Alert tone="error" title="Could not load the notifications">
          {(error as ApiError).message}
        </Alert>
      ) : isLoading || !data ? (
        <LoadingBlock label="Loading notifications…" />
      ) : (
        <div className="space-y-6">
          {!data.ready && (
            <Alert tone="error" title="Nothing can be sent yet">
              Firebase is not set up on the server.
            </Alert>
          )}
          <Audience audience={data.audience} />
          {/* Remade after each save, so the form always starts from what is stored. */}
          <ScheduleCard key={data.settings.updated_at} settings={data.settings} />
          <PreviewCard />
          <RunsCard runs={data.runs} />
        </div>
      )}
    </>
  );
}

function Audience({ audience: a }: { audience: PushOverview["audience"] }) {
  const figures = [
    { label: "Android phones", value: a.phones, note: `${formatNumber(a.guests)} not logged in` },
    {
      label: "Get their own sign",
      value: a.with_sign,
      note: `of ${formatNumber(a.people)} people; the rest have no birth date`,
    },
    { label: "Get their own chart", value: a.with_chart, note: "birth time is known too" },
    { label: "Switched off", value: a.switched_off, note: "by themselves, in the App" },
  ];
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {figures.map((f) => (
          <div key={f.label} className="card-surface px-5 py-4">
            <p className="text-sm font-medium text-muted-foreground">{f.label}</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-foreground">
              {formatNumber(f.value)}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">{f.note}</p>
          </div>
        ))}
      </div>
      {a.iphones_waiting > 0 && (
        <Alert tone="warning" title={`iPhones waiting: ${formatNumber(a.iphones_waiting)}`}>
          iPhones need the push key from the Apple Developer account. Until it is added, only
          Android phones are notified.
        </Alert>
      )}
    </div>
  );
}

function ScheduleCard({ settings }: { settings: PushSettings }) {
  const queryClient = useQueryClient();
  const [draft, setDraft] = React.useState(settings);

  const changes: PushSettingsPatch = {};
  for (const { id } of KINDS) {
    if (draft[id].enabled !== settings[id].enabled) changes[`${id}_enabled`] = draft[id].enabled;
    if (draft[id].time !== settings[id].time) changes[`${id}_time`] = draft[id].time;
  }
  if (draft.tithi_all !== settings.tithi_all) changes.tithi_all = draft.tithi_all;
  if (draft.max_per_day !== settings.max_per_day) changes.max_per_day = draft.max_per_day;
  const changed = Object.keys(changes).length > 0;
  const incomplete = KINDS.some(({ id }) => !draft[id].time);

  const save = useMutation({
    mutationFn: () => adminPushApi.update(changes),
    onSuccess: (fresh) => {
      queryClient.setQueryData(["admin", "push"], fresh);
      toast.success("Notifications saved.");
    },
    onError: (e: ApiError) => toast.error(e.message),
  });

  const edit = (id: PushKind, part: Partial<PushSettings[PushKind]>) =>
    setDraft((d) => ({ ...d, [id]: { ...d[id], ...part } }));

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>When to send</CardTitle>
          <CardDescription>
            Times follow each phone&apos;s own clock. Turned on or moved after its time has passed,
            a notification starts the next day.
          </CardDescription>
        </div>
      </CardHeader>
      <div className="divide-y divide-border border-y border-border">
        {KINDS.map(({ id, label, about, Icon }) => (
          <div key={id} className="grid gap-4 px-5 py-5 sm:grid-cols-[1fr_auto] sm:items-center">
            <div className="flex gap-4">
              <span className="medallion flex size-11 shrink-0 items-center justify-center rounded-2xl">
                <Icon className="size-5 text-ink-800" />
              </span>
              <div className="min-w-0">
                <p className="font-semibold text-foreground">{label}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{about}</p>
                {draft[id].enabled && draft[id].time && (
                  <p className="mt-1.5 text-sm font-medium text-success">
                    Goes out at {spoken(draft[id].time)}
                  </p>
                )}
                {id === "tithi" && (
                  <label className="mt-3 flex items-center gap-2.5 text-sm text-foreground">
                    <input
                      type="checkbox"
                      className="size-4 accent-brand-600"
                      checked={draft.tithi_all}
                      onChange={(e) => setDraft((d) => ({ ...d, tithi_all: e.target.checked }))}
                    />
                    Also the small monthly vrats and Pradosh
                  </label>
                )}
              </div>
            </div>
            <div className="flex items-center gap-4 pl-15 sm:pl-0">
              <div className="w-40">
                <Input
                  type="time"
                  aria-label={`${label}: time`}
                  value={draft[id].time}
                  invalid={!draft[id].time}
                  onChange={(e) => edit(id, { time: e.target.value })}
                />
              </div>
              <Switch
                ariaLabel={label}
                checked={draft[id].enabled}
                onChange={(enabled) => edit(id, { enabled })}
              />
              <span className="w-6 text-sm font-medium text-muted-foreground">
                {draft[id].enabled ? "On" : "Off"}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-end justify-between gap-4 px-5 py-5">
        <Field
          label="Most one person gets in a day"
          htmlFor="push-limit"
          hint="When there is more to say, the most important goes first."
          className="w-full sm:w-80"
        >
          <Select
            id="push-limit"
            value={draft.max_per_day}
            onChange={(e) => setDraft((d) => ({ ...d, max_per_day: Number(e.target.value) }))}
          >
            <option value={1}>1 notification</option>
            <option value={2}>2 notifications</option>
            <option value={3}>3 notifications</option>
          </Select>
        </Field>
        <Button
          onClick={() => save.mutate()}
          loading={save.isPending}
          disabled={!changed || incomplete}
        >
          {changed ? "Save changes" : "Saved"}
        </Button>
      </div>
    </Card>
  );
}

function PreviewCard() {
  const [sign, setSign] = React.useState(7);
  const [email, setEmail] = React.useState("");
  const [asked, setAsked] = React.useState("");
  const [day, setDay] = React.useState("");
  const [language, setLanguage] = React.useState<PushLanguage>("bn");

  // While another is being worked out the last one stays, faded and without its name.
  const { data, error, isPlaceholderData: old } = useQuery({
    queryKey: ["admin", "push", "preview", asked || sign, day],
    queryFn: () =>
      adminPushApi.preview({
        ...(asked ? { email: asked } : { sign }),
        ...(day ? { day } : {}),
      }),
    placeholderData: keepPreviousData,
    retry: false,
  });

  const test = useMutation({
    mutationFn: (kind: PushKind) => adminPushApi.test({ email: asked, kind }),
    onSuccess: (r) =>
      r.sent
        ? toast.success(`Sent to ${r.sent} phone${r.sent === 1 ? "" : "s"}.`)
        : toast.error(r.error ?? "It could not be sent."),
    onError: (e: ApiError) => toast.error(e.message),
  });

  return (
    <Card>
      <CardHeader className="flex-wrap gap-3">
        <div>
          <CardTitle>Read before it goes out</CardTitle>
          <CardDescription>
            Worked out by the same calculation that sends them. Looking sends nothing.
          </CardDescription>
        </div>
        <div
          role="group"
          aria-label="Language"
          className="flex rounded-full border border-border bg-surface-muted p-1"
        >
          {LANGUAGES.map((l) => (
            <button
              key={l.id}
              type="button"
              aria-pressed={language === l.id}
              onClick={() => setLanguage(l.id)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                language === l.id
                  ? "bg-surface text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {l.label}
            </button>
          ))}
        </div>
      </CardHeader>
      <CardBody className="space-y-5 px-5">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[1fr_1fr_1.6fr]">
          <Field label="Moon sign" htmlFor="push-sign">
            <Select
              id="push-sign"
              value={asked ? "" : sign}
              onChange={(e) => {
                setSign(Number(e.target.value));
                setAsked("");
                setEmail("");
              }}
            >
              {asked && <option value="">From the account</option>}
              {SIGNS.map((name, index) => (
                <option key={name} value={index}>
                  {name}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Day" htmlFor="push-day" hint="Empty means today.">
            <Input
              id="push-day"
              type="date"
              value={day}
              min="2020-01-01"
              max="2040-12-31"
              onChange={(e) => setDay(e.target.value)}
            />
          </Field>
          <form
            className="md:col-span-2 xl:col-span-1"
            onSubmit={(e) => {
              e.preventDefault();
              setAsked(email.trim());
            }}
          >
            <Field
              label="Or one account"
              htmlFor="push-email"
              hint="Shows that person's own, and lets you send a test to their phone."
            >
              <div className="flex gap-2">
                <Input
                  id="push-email"
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Button type="submit" variant="secondary" disabled={!email.trim()}>
                  Show
                </Button>
              </div>
            </Field>
          </form>
        </div>

        {error ? (
          <Alert tone="error">{(error as ApiError).message}</Alert>
        ) : !data ? (
          <LoadingBlock label="Working it out…" />
        ) : (
          <>
            {asked && !old && (
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">{data.name}</strong>
                {data.sign
                  ? ` · ${data.sign} Moon sign`
                  : " · Moon sign not known: the birth details are missing or not enough to be sure"}
              </p>
            )}
            <div
              className={cn(
                "grid items-start gap-4 transition-opacity lg:grid-cols-3",
                old && "opacity-50",
              )}
            >
              {data.items.map((item) => {
                const text = item.text[language];
                return (
                  <div key={item.kind} className="space-y-2.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-sm font-semibold text-foreground">{SHORT[item.kind]}</p>
                      {item.day && (
                        <p className="whitespace-nowrap text-xs text-muted-foreground">
                          {formatDate(item.day)}
                        </p>
                      )}
                    </div>
                    {text ? (
                      <div
                        lang={language}
                        className="rounded-3xl border border-border bg-surface-muted p-4"
                      >
                        <p className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="flex size-5 items-center justify-center rounded-full bg-brand-600 text-white">
                            <Sparkles className="size-3" aria-hidden />
                          </span>
                          DivinLink
                        </p>
                        <p className="mt-2 font-semibold leading-snug text-foreground">
                          {text.title}
                        </p>
                        <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-foreground/80">
                          {text.body}
                        </p>
                      </div>
                    ) : (
                      <p className="rounded-3xl border border-dashed border-border-strong/50 p-4 text-sm text-muted-foreground">
                        Nothing in the coming weeks.
                      </p>
                    )}
                    {asked && text && (
                      <Button
                        variant="secondary"
                        size="sm"
                        loading={test.isPending && test.variables === item.kind}
                        disabled={test.isPending || old}
                        onClick={() => test.mutate(item.kind)}
                      >
                        <Send className="size-3.5" aria-hidden /> Send test to this phone
                      </Button>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}
      </CardBody>
    </Card>
  );
}

function RunsCard({ runs }: { runs: PushOverview["runs"] }) {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Sent in the last 14 days</CardTitle>
          <CardDescription>
            Sent means Google accepted it. A phone that is off gets it when it comes back.
          </CardDescription>
        </div>
      </CardHeader>
      {runs.length === 0 ? (
        <div className="px-5 pb-5">
          <EmptyState
            icon={BellRing}
            title="Nothing sent yet"
            description="What goes out is counted here, day by day."
          />
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-y border-border bg-surface-muted text-left text-muted-foreground">
              <tr>
                <th className="px-5 py-3 font-medium">Day</th>
                <th className="px-3 py-3 font-medium">Notification</th>
                <th className="px-3 py-3 text-right font-medium">Sent</th>
                <th className="px-3 py-3 text-right font-medium">Not sent</th>
                <th className="px-5 py-3 text-right font-medium">Waiting</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {runs.map((run) => (
                <tr key={`${run.day}-${run.kind}`}>
                  <td className="whitespace-nowrap px-5 py-3">{formatDate(run.day)}</td>
                  <td className="whitespace-nowrap px-3 py-3">{LABEL[run.kind]}</td>
                  <td className="px-3 py-3 text-right tabular-nums">{formatNumber(run.sent)}</td>
                  <td
                    className={cn(
                      "px-3 py-3 text-right tabular-nums",
                      run.failed > 0 && "text-danger",
                    )}
                  >
                    {formatNumber(run.failed)}
                  </td>
                  <td className="px-5 py-3 text-right tabular-nums">{formatNumber(run.waiting)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}

"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Send } from "lucide-react";
import * as React from "react";
import { toast } from "sonner";

import {
  Badge,
  Button,
  Card,
  CardBody,
  CardDescription,
  CardHeader,
  CardTitle,
  ConfirmModal,
  Field,
  Input,
  Select,
  Textarea,
} from "@/components/ui";
import { adminPushApi } from "@/lib/api";
import { ApiError } from "@/lib/api/client";
import { formatDateTime, formatNumber } from "@/lib/utils";
import { useAuth } from "@/providers/auth-provider";
import type { PushLanguage, PushMessage, PushPage, PushText } from "@/types/push";

import { LANGUAGES, LanguageTabs, PhoneNote } from "./parts";

const TITLE_MAX = 80;
const BODY_MAX = 500;

const PAGES: { id: PushPage; label: string }[] = [
  { id: "app", label: "Just open the App" },
  { id: "horoscope", label: "Daily horoscope" },
  { id: "panchang", label: "Panchang" },
  { id: "festivals", label: "Festivals" },
  { id: "kundli", label: "Kundli" },
  { id: "matching", label: "Kundli matching" },
  { id: "numerology", label: "Numerology" },
  { id: "vastu", label: "Vastu" },
  { id: "astrologers", label: "Astrologers" },
  { id: "ai_astrologer", label: "AI astrologer" },
  { id: "purohits", label: "Purohits" },
  { id: "reports", label: "Report store" },
  { id: "shop", label: "Shop" },
  { id: "courses", label: "Courses" },
  { id: "wallet", label: "Wallet" },
];
const PAGE_LABEL = Object.fromEntries(PAGES.map((p) => [p.id, p.label])) as Record<PushPage, string>;

const EMPTY: Record<PushLanguage, PushText> = {
  bn: { title: "", body: "" },
  hi: { title: "", body: "" },
  en: { title: "", body: "" },
};
/** The order the server looks in when a phone's own language was not written. */
const FALLBACK: PushLanguage[] = ["en", "hi", "bn"];

const nameOf = (id: PushLanguage) => LANGUAGES.find((l) => l.id === id)!.name;

export function MessageCard({ reach, ready }: { reach: number; ready: boolean }) {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const [language, setLanguage] = React.useState<PushLanguage>("bn");
  const [draft, setDraft] = React.useState(EMPTY);
  const [page, setPage] = React.useState<PushPage>("app");
  const [email, setEmail] = React.useState(user?.email ?? "");
  const [asking, setAsking] = React.useState(false);
  // One id per message: sending again after a lost connection is the same message.
  const [requestId, setRequestId] = React.useState(() => crypto.randomUUID());

  const edit = (part: Partial<PushText>) => {
    setDraft((d) => ({ ...d, [language]: { ...d[language], ...part } }));
    setRequestId(crypto.randomUUID());
  };

  const filled = (id: PushLanguage) => draft[id].title.trim() && draft[id].body.trim();
  const started = (id: PushLanguage) => draft[id].title.trim() || draft[id].body.trim();
  const written = LANGUAGES.map((l) => l.id).filter(filled);
  const half = LANGUAGES.map((l) => l.id).find((id) => started(id) && !filled(id));
  const spare = FALLBACK.find((id) => written.includes(id));
  const missing = LANGUAGES.filter((l) => !written.includes(l.id)).map((l) => l.name);
  const complete = written.length > 0 && !half;

  const text = Object.fromEntries(written.map((id) => [id, draft[id]]));
  const shown = filled(language) || !spare ? language : spare;

  const test = useMutation({
    mutationFn: () => adminPushApi.testMessage({ email: email.trim(), text, page }),
    onSuccess: (r) =>
      r.sent
        ? toast.success(`Sent to ${r.sent} phone${r.sent === 1 ? "" : "s"} of this account.`)
        : toast.error(r.error ?? "It could not be sent."),
    onError: (e: ApiError) => toast.error(e.message),
  });

  const send = useMutation({
    mutationFn: () => adminPushApi.sendMessage({ request_id: requestId, text, page }),
    onSuccess: () => {
      toast.success("Sending to every phone.");
      setAsking(false);
      setDraft(EMPTY);
      setPage("app");
      setRequestId(crypto.randomUUID());
      void queryClient.invalidateQueries({ queryKey: ["admin", "push"], exact: true });
    },
    onError: (e: ApiError) => {
      setAsking(false);
      toast.error(e.message);
    },
  });

  return (
    <Card>
      <CardHeader className="flex-wrap gap-3">
        <div>
          <CardTitle>Write to everyone</CardTitle>
          <CardDescription>
            Your own message, on every phone with the App. One language is enough.
          </CardDescription>
        </div>
        <LanguageTabs value={language} onChange={setLanguage} written={written} />
      </CardHeader>
      <CardBody className="grid items-start gap-6 px-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <Field
            label="Title"
            htmlFor="push-title"
            hint={`${draft[language].title.length} of ${TITLE_MAX} letters`}
          >
            <Input
              id="push-title"
              lang={language}
              maxLength={TITLE_MAX}
              value={draft[language].title}
              onChange={(e) => edit({ title: e.target.value })}
            />
          </Field>
          <Field
            label="Message"
            htmlFor="push-body"
            hint={`${draft[language].body.length} of ${BODY_MAX} letters`}
          >
            <Textarea
              id="push-body"
              lang={language}
              rows={4}
              maxLength={BODY_MAX}
              value={draft[language].body}
              onChange={(e) => edit({ body: e.target.value })}
            />
          </Field>
          <Field label="A tap opens" htmlFor="push-page">
            <Select
              id="push-page"
              value={page}
              onChange={(e) => {
                setPage(e.target.value as PushPage);
                setRequestId(crypto.randomUUID());
              }}
            >
              {PAGES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <p className="text-sm font-semibold text-foreground">On the phone</p>
            <PhoneNote
              language={shown}
              text={{
                title: draft[shown].title.trim() || "Title",
                body: draft[shown].body.trim() || "Message",
              }}
            />
            <p className="text-xs text-muted-foreground" aria-live="polite">
              {half
                ? `The ${nameOf(half)} one needs both a title and a message.`
                : spare && missing.length > 0
                  ? `People who use ${missing.join(" or ")} get the ${nameOf(spare)} one.`
                  : spare
                    ? "Everyone gets their own language."
                    : "Write a title and a message."}
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              test.mutate();
            }}
          >
            <Field
              label="Try it first"
              htmlFor="push-try"
              hint="Goes only to the phones signed in to the App with this email."
            >
              <div className="flex flex-wrap gap-2">
                <Input
                  id="push-try"
                  type="email"
                  className="min-w-52 flex-1"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Button
                  type="submit"
                  variant="secondary"
                  className="shrink-0"
                  loading={test.isPending}
                  disabled={!complete || !email.trim() || !ready}
                >
                  Send test
                </Button>
              </div>
            </Field>
          </form>
        </div>
      </CardBody>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border px-5 py-5">
        <p className="text-sm text-muted-foreground">
          {reach === 1 ? "1 phone" : `${formatNumber(reach)} phones`} will get it. People who
          switched notifications off in the App will not.
        </p>
        <Button onClick={() => setAsking(true)} disabled={!complete || !ready || reach === 0}>
          <Send className="size-4" aria-hidden /> Send to everyone
        </Button>
      </div>
      <ConfirmModal
        open={asking}
        onClose={() => !send.isPending && setAsking(false)}
        onConfirm={() => send.mutate()}
        loading={send.isPending}
        tone="primary"
        title={`Send to ${formatNumber(reach)} ${reach === 1 ? "phone" : "phones"}?`}
        description={`“${spare ? draft[spare].title.trim() : ""}” goes out at once and cannot be taken back.`}
        confirmLabel="Send now"
      />
    </Card>
  );
}

export function MessagesCard({ messages }: { messages: PushMessage[] }) {
  if (messages.length === 0) return null;
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Messages you sent</CardTitle>
          <CardDescription>The last 20, newest first.</CardDescription>
        </div>
      </CardHeader>
      <ul className="divide-y divide-border border-t border-border">
        {messages.map((m) => {
          const first = LANGUAGES.map((l) => l.id).find((id) => m.text[id])!;
          return (
            <li key={m.id} className="grid gap-3 px-5 py-4 sm:grid-cols-[1fr_auto] sm:items-start">
              <div className="min-w-0">
                <p lang={first} className="break-words font-semibold text-foreground">
                  {m.text[first]?.title}
                </p>
                <p lang={first} className="mt-0.5 line-clamp-2 break-words text-sm text-foreground/80">
                  {m.text[first]?.body}
                </p>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  {[
                    formatDateTime(m.created_at),
                    m.by,
                    LANGUAGES.filter((l) => m.text[l.id])
                      .map((l) => l.name)
                      .join(", "),
                    PAGE_LABEL[m.page],
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
              <div className="flex items-center gap-3 text-sm tabular-nums sm:flex-col sm:items-end sm:gap-1.5">
                <Badge tone={m.status === "sending" ? "gold" : "green"}>
                  {m.status === "sending" ? "Sending" : "Finished"}
                </Badge>
                <span className="text-foreground">{formatNumber(m.sent)} sent</span>
                {m.failed > 0 && (
                  <span className="text-danger">{formatNumber(m.failed)} not sent</span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

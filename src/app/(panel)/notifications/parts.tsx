import { Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";
import type { PushLanguage, PushText } from "@/types/push";

export const LANGUAGES: { id: PushLanguage; label: string; name: string }[] = [
  { id: "bn", label: "বাংলা", name: "Bangla" },
  { id: "hi", label: "हिन्दी", name: "Hindi" },
  { id: "en", label: "English", name: "English" },
];

export function LanguageTabs({
  value,
  onChange,
  written,
}: {
  value: PushLanguage;
  onChange: (language: PushLanguage) => void;
  /** Languages to mark as having something in them. */
  written?: PushLanguage[];
}) {
  return (
    <div
      role="group"
      aria-label="Language"
      className="flex rounded-full border border-border bg-surface-muted p-1"
    >
      {LANGUAGES.map((l) => (
        <button
          key={l.id}
          type="button"
          aria-pressed={value === l.id}
          onClick={() => onChange(l.id)}
          className={cn(
            "flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
            value === l.id
              ? "bg-surface text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {l.label}
          {written?.includes(l.id) && (
            <span className="size-1.5 rounded-full bg-success" aria-label="written" />
          )}
        </button>
      ))}
    </div>
  );
}

/** A notification as it looks on a phone. */
export function PhoneNote({ text, language }: { text: PushText; language: PushLanguage }) {
  return (
    <div lang={language} className="rounded-3xl border border-border bg-surface-muted p-4">
      <p className="flex items-center gap-2 text-xs text-muted-foreground">
        <span className="flex size-5 items-center justify-center rounded-full bg-brand-600 text-white">
          <Sparkles className="size-3" aria-hidden />
        </span>
        DivinLink
      </p>
      <p className="mt-2 break-words font-semibold leading-snug text-foreground">{text.title}</p>
      <p className="mt-1 whitespace-pre-line break-words text-sm leading-relaxed text-foreground/80">
        {text.body}
      </p>
    </div>
  );
}

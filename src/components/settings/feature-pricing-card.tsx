"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Sparkles,
  Sun,
  Compass,
  HeartHandshake,
  Orbit,
  Hourglass,
  Moon,
  Star,
  Hand,
  ScanFace,
  Hash,
  Home,
  BookOpen,
  Loader2,
  CheckCircle2,
  ExternalLink,
  FileDown,
} from "lucide-react";
import * as React from "react";
import { toast } from "sonner";

import {
  Alert,
  Button,
  Card,
  CardBody,
  CardDescription,
  CardHeader,
  CardTitle,
  Field,
  Input,
  Switch,
} from "@/components/ui";
import { adminSettingsApi } from "@/lib/api";
import { ApiError } from "@/lib/api/client";
import { coinWord, type PlatformSettings } from "@/types";

interface FeatureConfig {
  id: string;
  keyPrefix: string;
  name: string;
  bengaliName: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  defaultCoins: number;
  publicUrl: string;
}

const FEATURES: FeatureConfig[] = [
  {
    id: "daily_horoscope",
    keyPrefix: "daily_horoscope",
    name: "Daily Horoscope",
    bengaliName: "দৈনিক রাশিফল",
    description: "Real-time NASA JPL Ephemeris Moon transit (Gochar) and daily Vedic Panchang.",
    icon: Sun,
    defaultCoins: 0,
    publicUrl: "https://astra-astrology-web.vercel.app/daily-horoscope",
  },
  {
    id: "annual_horoscope",
    keyPrefix: "annual_horoscope",
    name: "1-Year Annual Horoscope & Lal Kitab Report",
    bengaliName: "১ বছরের বার্ষিক রাশিফল ও লাল কিতাব মহাপ্রতিকার",
    description: "Personalized 1-Year Varshphal forecast across 6 life pillars with authentic Lal Kitab remedies, Gomti Chakra totke, and printable royal PDF.",
    icon: BookOpen,
    defaultCoins: 50,
    publicUrl: "https://astra-astrology-web.vercel.app/daily-horoscope",
  },
  {
    id: "lal_kitab",
    keyPrefix: "lal_kitab",
    name: "Lal Kitab Kundli & Varshphal",
    bengaliName: "লাল কিতাব কুণ্ডলী ও বর্ষফল",
    description: "Lal Kitab Teva with pakka ghar, sleeping planets, Rin, takkar and the 1952 age-table Varshphal, with remedies. Charged once per birth chart; changing the year or language is free.",
    icon: BookOpen,
    defaultCoins: 20,
    publicUrl: "https://astra-astrology-web.vercel.app/lal-kitab",
  },
  {
    id: "lal_kitab_pdf",
    keyPrefix: "lal_kitab_pdf",
    name: "Lal Kitab PDF Report",
    bengaliName: "লাল কিতাব PDF রিপোর্ট",
    description: "Downloadable 1952 Lal Kitab Teva, Rin, Varshphal & Remedies PDF Dossier (billed separately from Lal Kitab unlock).",
    icon: FileDown,
    defaultCoins: 50,
    publicUrl: "https://www.divinlink.com/lal-kitab",
  },
  {
    id: "kundli",
    keyPrefix: "kundli",
    name: "Kundli (Birth Chart)",
    bengaliName: "জন্মকুষ্ঠি ও লগ্ন ছক",
    description: "Vedic Lagna (D1), Navamsa (D9), 3x3 Vimshottari Dasha, planetary positions & yogas.",
    icon: Compass,
    defaultCoins: 20,
    publicUrl: "https://astra-astrology-web.vercel.app/kundli",
  },
  {
    id: "kundli_pdf",
    keyPrefix: "kundli_pdf",
    name: "Kundli Full PDF Report (DivinLink Horosoft Edition)",
    bengaliName: "সম্পূর্ণ কুষ্ঠি ও রাশিফল PDF রিপোর্ট",
    description: "113-Page Horosoft Model 7 Comprehensive Kundli PDF Dossier with Shodashvarga, Vimshottari/Yogini Dashas, Ashtakavarga, Shadbala, Lal Kitab & KP Analysis.",
    icon: FileDown,
    defaultCoins: 50,
    publicUrl: "https://www.divinlink.com/kundli",
  },
  {
    id: "kundli_matching",
    keyPrefix: "kundli_matching",
    name: "Kundli Matching",
    bengaliName: "বিবাহ মিলন ও গুণ বিচার",
    description: "36 Gunas Ashtakoot Milan, Rajjoo Dosha, Vedha Dosha, and Manglik compatibility.",
    icon: HeartHandshake,
    defaultCoins: 20,
    publicUrl: "https://astra-astrology-web.vercel.app/kundli-matching",
  },
  {
    id: "kundli_matching_pdf",
    keyPrefix: "kundli_matching_pdf",
    name: "Kundli Matching PDF Report",
    bengaliName: "বিবাহ মিলন PDF রিপোর্ট",
    description: "Complete 36-Guna Ashtakoot, Dashakoot, Manglik, Dosha Cancellations & Marriage Remedies PDF Dossier.",
    icon: FileDown,
    defaultCoins: 50,
    publicUrl: "https://www.divinlink.com/kundli-matching",
  },
  {
    id: "kp_calculator",
    keyPrefix: "kp_calculator",
    name: "KP Astrology",
    bengaliName: "কেপি জ্যোতিষ ক্যালকুলেটর",
    description: "Krishnamurti Paddhati 12 Placidus cusps, Ruling Planets, and sub-lord hierarchy.",
    icon: Orbit,
    defaultCoins: 20,
    publicUrl: "https://astra-astrology-web.vercel.app/kp-calculator",
  },
  {
    id: "dasha_calculator",
    keyPrefix: "dasha_calculator",
    name: "Dasha Calculator",
    bengaliName: "বিংশোত্তরী দশা ক্যালকুলেটর",
    description: "Complete Vimshottari Mahadasha, Antardasha, and Pratyantardasha timeline.",
    icon: Hourglass,
    defaultCoins: 15,
    publicUrl: "https://astra-astrology-web.vercel.app/dasha-calculator",
  },
  {
    id: "rashi_calculator",
    keyPrefix: "rashi_calculator",
    name: "Rashi Calculator",
    bengaliName: "চন্দ্র রাশি ক্যালকুলেটর",
    description: "Moon Sign calculation, traits, Vedic remedies, and Avakahada Chakra.",
    icon: Moon,
    defaultCoins: 10,
    publicUrl: "https://astra-astrology-web.vercel.app/rashi-calculator",
  },
  {
    id: "nakshatra_calculator",
    keyPrefix: "nakshatra_calculator",
    name: "Nakshatra Calculator",
    bengaliName: "জন্ম নক্ষত্র ক্যালকুলেটর",
    description: "Birth Star, Pada, Tarabala, Deity, Sacred Tree, and Beej Mantra.",
    icon: Star,
    defaultCoins: 10,
    publicUrl: "https://astra-astrology-web.vercel.app/nakshatra-calculator",
  },
  {
    id: "palm_reading",
    keyPrefix: "palm_reading",
    name: "Palm Reading (AI Scan)",
    bengaliName: "হস্তরেখা বিচার (কম্পিউটার ভিশন)",
    description: "AI Computer Vision hand detection, major crease tracing, and palmistry analysis.",
    icon: Hand,
    defaultCoins: 25,
    publicUrl: "https://astra-astrology-web.vercel.app/palm-reading",
  },
  {
    id: "face_reading",
    keyPrefix: "face_reading",
    name: "Face Reading (AI Scan)",
    bengaliName: "মুখমণ্ডল বিচার (সমুদ্রিক শাস্ত্র)",
    description: "Facial morphology measurements and Vedic Samudrika Shastra reading.",
    icon: ScanFace,
    defaultCoins: 25,
    publicUrl: "https://astra-astrology-web.vercel.app/face-reading",
  },
  {
    id: "numerology",
    keyPrefix: "numerology",
    name: "Numerology",
    bengaliName: "সংখ্যা জ্যোতিষ (নিউমারোলজি)",
    description: "Vedic & Chaldean Numerology, Lo Shu Grid, Mahadasha, Name & Mobile Audit.",
    icon: Hash,
    defaultCoins: 20,
    publicUrl: "https://astra-astrology-web.vercel.app/numerology",
  },
  {
    id: "numerology_pdf",
    keyPrefix: "numerology_pdf",
    name: "Numerology PDF Report",
    bengaliName: "নিউমারোলজি PDF রিপোর্ট",
    description: "Downloadable Vedic & Chaldean Numerology, Lo Shu Grid, Name/Mobile Correction & Remedies PDF.",
    icon: FileDown,
    defaultCoins: 50,
    publicUrl: "https://www.divinlink.com/numerology",
  },
  {
    id: "vastu",
    keyPrefix: "vastu",
    name: "Vastu Shastra",
    bengaliName: "বাস্তু শাস্ত্র ও কম্পাস অডিট",
    description: "Real-time 16-Zone & 32-Pada Sensor Compass, Ayadi Shadvarga & Vedic Remedies.",
    icon: Home,
    defaultCoins: 25,
    publicUrl: "https://astra-astrology-web.vercel.app/vastu",
  },
  {
    id: "vastu_compass",
    keyPrefix: "vastu_compass",
    name: "Vastu Compass Zone Analysis",
    bengaliName: "বাস্তু কম্পাস জোন বিশ্লেষণ",
    description: "16-zone reading of every room and object on the live compass, from the client's Vastu texts. One charge unlocks all categories for the rest of the day (IST). The compass itself stays free.",
    icon: Compass,
    defaultCoins: 10,
    publicUrl: "https://www.divinlink.com/vastu",
  },
];

export function FeaturePricingCard({ settings }: { settings: PlatformSettings }) {
  const queryClient = useQueryClient();

  const [form, setForm] = React.useState<Record<string, { coins: string; enabled: boolean }>>(() => {
    const initial: Record<string, { coins: string; enabled: boolean }> = {};
    for (const f of FEATURES) {
      const coinsKey = `${f.keyPrefix}_coins` as keyof PlatformSettings;
      const enabledKey = `${f.keyPrefix}_enabled` as keyof PlatformSettings;
      const rawCoins = settings[coinsKey];
      const rawEnabled = settings[enabledKey];

      initial[f.id] = {
        coins: String(typeof rawCoins === "number" ? rawCoins : f.defaultCoins),
        enabled: typeof rawEnabled === "boolean" ? rawEnabled : true,
      };
    }
    return initial;
  });

  const [fieldError, setFieldError] = React.useState<string | null>(null);
  const [previewLockEnabled, setPreviewLockEnabled] = React.useState<boolean>(
    settings.preview_lock_enabled ?? true,
  );
  const [guestLimit, setGuestLimit] = React.useState<string>(
    String(settings.guest_preview_limit_per_hour ?? 5),
  );

  // Sync state if settings change
  React.useEffect(() => {
    if (settings) {
      setPreviewLockEnabled(settings.preview_lock_enabled ?? true);
      setGuestLimit(String(settings.guest_preview_limit_per_hour ?? 5));
      setForm((prev) => {
        const next = { ...prev };
        for (const f of FEATURES) {
          const coinsKey = `${f.keyPrefix}_coins` as keyof PlatformSettings;
          const enabledKey = `${f.keyPrefix}_enabled` as keyof PlatformSettings;
          const rawCoins = settings[coinsKey];
          const rawEnabled = settings[enabledKey];

          next[f.id] = {
            coins: String(typeof rawCoins === "number" ? rawCoins : f.defaultCoins),
            enabled: typeof rawEnabled === "boolean" ? rawEnabled : true,
          };
        }
        return next;
      });
    }
  }, [settings]);

  const save = useMutation({
    mutationFn: (payload: Record<string, any>) => adminSettingsApi.setFeaturePricing(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin", "settings"] });
      toast.success("Feature coin pricing updated successfully!");
    },
    onError: (e: ApiError) => setFieldError(e.message),
  });

  const handleCoinChange = (featureId: string, value: string) => {
    setForm((prev) => ({
      ...prev,
      [featureId]: {
        ...prev[featureId],
        coins: value,
      },
    }));
  };

  const handleToggle = (featureId: string, enabled: boolean) => {
    setForm((prev) => ({
      ...prev,
      [featureId]: {
        ...prev[featureId],
        enabled,
      },
    }));
  };

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setFieldError(null);

    const payload: Record<string, any> = {};

    for (const f of FEATURES) {
      const val = form[f.id];
      const coinsNum = Number(val.coins);

      if (!val.coins.trim() || !Number.isInteger(coinsNum) || coinsNum < 0) {
        setFieldError(`Enter a valid whole coin amount (0 or more) for ${f.name}.`);
        return;
      }

      payload[`${f.keyPrefix}_coins`] = coinsNum;
      payload[`${f.keyPrefix}_enabled`] = val.enabled;
    }

    const parsedGuestLimit = Number(guestLimit);
    if (!guestLimit.trim() || !Number.isInteger(parsedGuestLimit) || parsedGuestLimit < 0 || parsedGuestLimit > 500) {
      setFieldError("Guest hourly preview limit must be a whole number between 0 and 500.");
      return;
    }
    payload.preview_lock_enabled = previewLockEnabled;
    payload.guest_preview_limit_per_hour = parsedGuestLimit;

    save.mutate(payload);
  }

  return (
    <div className="mb-6 rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="size-5 text-amber-500" />
            <span>Feature Coin Pricing & Controls (ফিচার কয়েন কন্ট্রোল)</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Set how many coins a user must spend per calculation. Setting <strong className="text-emerald-600 font-bold">0 coins</strong> makes the feature completely free.
          </p>
        </div>
      </div>

      <form onSubmit={submit} className="space-y-6">
        <div className="divide-y divide-slate-100 dark:divide-slate-800/80 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 overflow-hidden">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            const current = form[feat.id] || { coins: "0", enabled: true };
            const coinNumber = Number(current.coins);
            const isFree = coinNumber === 0;

            return (
              <div
                key={feat.id}
                className="flex flex-col gap-4 p-4 transition-colors sm:flex-row sm:items-center sm:justify-between hover:bg-amber-50/30 dark:hover:bg-slate-800/40"
              >
                {/* Left: Icon, Name & Description */}
                <div className="flex items-start gap-3.5">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-amber-200/80 dark:border-amber-800/60 bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 shadow-inner">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-white text-sm">{feat.name}</span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-serif">
                        ({feat.bengaliName})
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-black border tracking-wide ${!current.enabled
                          ? "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-900"
                          : isFree
                            ? "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800"
                            : "bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800"
                          }`}
                      >
                        {!current.enabled
                          ? "Disabled"
                          : isFree
                            ? "Free (বিনামূল্যে)"
                            : `${coinNumber} ${coinWord(coinNumber)}`}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>

                {/* Right: Controls (Coins Input & Enable Toggle) */}
                <div className="flex items-center gap-4 self-end sm:self-center">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      Coins:
                    </span>
                    <input
                      type="number"
                      min={0}
                      step={1}
                      value={current.coins}
                      onChange={(e) => handleCoinChange(feat.id, e.target.value)}
                      className="w-20 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-3 py-1.5 text-center text-xs font-black text-slate-900 dark:text-white shadow-2xs focus:border-amber-500 focus:outline-hidden"
                    />
                  </div>

                  <div className="min-w-24">
                    <Switch
                      checked={current.enabled}
                      label={current.enabled ? "Enabled" : "Off"}
                      onChange={(val) => handleToggle(feat.id, val)}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {fieldError && <Alert tone="error">{fieldError}</Alert>}

        {/* Preview-Lock & Guest Hourly Rate Limit Controls */}
        <div className="rounded-2xl border border-amber-200/80 dark:border-amber-900/60 bg-amber-50/40 dark:bg-amber-950/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Free Preview + Blur/Lock Mode (গেস্ট প্রিভিউ ও লক সিস্টেম)
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Allows non-logged-in users to view a limited preview of Kundli, Matching, Numerology &amp; Lal Kitab while locking deep sections &amp; PDFs behind Login + Coin Unlock.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300 whitespace-nowrap">
                Guest Limit / hr:
              </span>
              <input
                type="number"
                min={0}
                max={500}
                step={1}
                value={guestLimit}
                onChange={(e) => setGuestLimit(e.target.value)}
                className="w-20 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-3 py-1.5 text-center text-xs font-black text-slate-900 dark:text-white"
              />
            </div>
            <Switch
              checked={previewLockEnabled}
              label={previewLockEnabled ? "Lock Preview On" : "Upfront Gate"}
              onChange={setPreviewLockEnabled}
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Changes take effect immediately across all web clients without a redeploy.
          </span>
          <button
            type="submit"
            disabled={save.isPending}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold shadow-xs hover:brightness-105 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
          >
            {save.isPending && <Loader2 className="size-4 animate-spin" />}
            <span>Save feature pricing</span>
          </button>
        </div>
      </form>
    </div>
  );
}

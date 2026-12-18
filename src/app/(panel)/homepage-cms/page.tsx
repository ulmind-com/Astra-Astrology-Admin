"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Sparkles,
  RotateCw,
  Upload,
  Image as ImageIcon,
  CheckCircle2,
  ExternalLink,
  RefreshCw,
  Save,
  Layers,
  Award,
  BookOpen,
  ArrowRight,
  Flame,
  Settings2,
  Eye,
  Sliders,
  Compass,
} from "lucide-react";
import Image from "next/image";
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
  Field,
  Input,
  LoadingBlock,
  Switch,
} from "@/components/ui";
import {
  cmsAdminApi,
  type HomePageCMSData,
  type HeroSlideConfig,
  type CinematicHeroSlideConfig,
} from "@/lib/api";
import { ApiError } from "@/lib/api/client";
import { useRequireAuth } from "@/providers/auth-provider";

type ActiveTab = "cinematic" | "slides" | "hero" | "chakra" | "cards" | "stats" | "services" | "cta";

const DEFAULT_CINEMATIC_SLIDES: CinematicHeroSlideConfig[] = [
  {
    id: "welcome",
    photo: "/images/home-cinematic/hero-1.webp",
    position: "center 62%",
    thumb: "/images/home-cinematic/rail-1.webp",
    layout: "one",
    title_en: "WELCOME TO DIVINLINK",
    title_bn: "ডিভাইনলিংকে স্বাগতম",
    title_hi: "डिवाइनलिंक में स्वागत",
    heading_en: "Discover DivinLink",
    heading_bn: "ডিভাইনলিংক আবিষ্কার করুন",
    heading_hi: "डिवाइनलिंक को जानें",
    description_en: "Verified Vedic astrologers, free kundli and daily guidance for you and your family",
    description_bn: "যাচাই করা বৈদিক জ্যোতিষী, ফ্রি কুণ্ডলী ও প্রতিদিনের দিশা, আপনার ও আপনার পরিবারের জন্য",
    description_hi: "सत्यापित वैदिक ज्योतिषी, मुफ़्त कुंडली और रोज़ का मार्गदर्शन, आपके और आपके परिवार के लिए",
  },
  {
    id: "guide",
    photo: "/images/home-cinematic/hero-2.webp",
    position: "center 55%",
    thumb: "/images/home-cinematic/rail-2.webp",
    layout: "one",
    title_en: "FIND YOUR GUIDE",
    title_bn: "আপনার গুরু খুঁজুন",
    title_hi: "अपना गुरु खोजें",
    heading_en: "Talk to experts",
    heading_bn: "বিশেষজ্ঞের সঙ্গে কথা বলুন",
    heading_hi: "विशेषज्ञों से बात करें",
    description_en: "Chat or call astrologers for love, career, marriage and health questions",
    description_bn: "প্রেম, কেরিয়ার, বিবাহ ও স্বাস্থ্যের প্রশ্নে জ্যোতিষীর সঙ্গে চ্যাট বা কল করুন",
    description_hi: "प्रेम, करियर, विवाह और स्वास्थ्य के सवालों पर ज्योतिषी से चैट या कॉल करें",
  },
  {
    id: "stars",
    photo: "/images/home-cinematic/hero-3.webp",
    position: "center 40%",
    thumb: "/images/home-cinematic/rail-3.webp",
    layout: "two",
    title_en: "EXPLORE\nTHE STARS",
    title_bn: "নক্ষত্রের\nসন্ধানে",
    title_hi: "सितारों को\nजानें",
    heading_en: "Read the stars",
    heading_bn: "নক্ষত্র পড়ুন",
    heading_hi: "सितारों को पढ़ें",
    description_en: "Explore your kundli, panchang and nakshatra through the eyes of Vedic tradition",
    description_bn: "বৈদিক ঐতিহ্যের চোখে আপনার কুণ্ডলী, পঞ্জিকা ও নক্ষত্র জানুন",
    description_hi: "वैदिक परंपरा की दृष्टि से अपनी कुंडली, पंचांग और नक्षत्र जानें",
  },
];

const DEFAULT_SLIDES: HeroSlideConfig[] = [
  {
    id: "slide-1",
    title: "Enjoy your relationship",
    subtitle: "don't stress over it",
    description: "Talk to India's top Vedic astrologers & tarot readers for instant relationship clarity.",
    cta_text: "Consult for FREE",
    cta_link: "/astrologers",
    badge_text: "India's Best Astrology Platform",
    badge_rating: "4.9/5",
    image_url: "/images/hero-couple.jpg",
    bg_gradient: "from-[#fffbf0] via-[#fff8dc] to-[#fceeb5]",
    border_color: "border-[#ebd881]",
  },
  {
    id: "slide-2",
    title: "Know your destiny & future",
    subtitle: "with free Vedic Janam Kundli",
    description: "Accurate planetary calculations, dosha analysis, and personalized remedies by Vedic experts.",
    cta_text: "Generate Free Kundli",
    cta_link: "/kundli",
    badge_text: "100% Free & Accurate Kundli",
    badge_rating: "NASA JPL Ephemeris",
    image_url: "/images/readings-kundli.jpg",
    bg_gradient: "from-[#fff9e6] via-[#fff3cc] to-[#fde5a3]",
    border_color: "border-[#e8ce6b]",
  },
  {
    id: "slide-3",
    title: "Check marriage compatibility",
    subtitle: "find your perfect soulmate",
    description: "Detailed 36-Gun Milan, Manglik Dosha report & life-long harmony analysis for bride & groom.",
    cta_text: "Match Kundli Now",
    cta_link: "/kundli-matching",
    badge_text: "Trusted Matchmaking",
    badge_rating: "36 Gunas Score",
    image_url: "/images/readings-matchmaking.jpg",
    bg_gradient: "from-[#fff6f0] via-[#ffeedd] to-[#ffdcb8]",
    border_color: "border-[#f2b992]",
  },
  {
    id: "slide-4",
    title: "Unlock secrets in your palm",
    subtitle: "with modern 3D AI biometrics",
    description: "Explore heart, head & life lines with interactive real-time 3D hand visualization.",
    cta_text: "Start Palm Reading",
    cta_link: "/palm-reading",
    badge_text: "Next-Gen 3D Biometrics",
    badge_rating: "3D Palmistry",
    image_url: "/images/readings-spirituality.jpg",
    bg_gradient: "from-[#f3faf6] via-[#e2f5ec] to-[#c7eedb]",
    border_color: "border-[#93dab7]",
  },
  {
    id: "slide-5",
    title: "Discover your true potential",
    subtitle: "via Samudrika Shastra face scan",
    description: "Biometric facial feature analysis revealing hidden personality traits, career paths & wealth.",
    cta_text: "Scan Your Face",
    cta_link: "/face-reading",
    badge_text: "Instant AI Physiognomy",
    badge_rating: "Camera Scan",
    image_url: "/images/readings-tarot.jpg",
    bg_gradient: "from-[#faf5ff] via-[#f3e8ff] to-[#e4ceff]",
    border_color: "border-[#cfa7f7]",
  },
  {
    id: "slide-6",
    title: "Harmonize your living space",
    subtitle: "attract wealth, peace & health",
    description: "Interactive 16-zone Vastu directional compass and elemental balance remedies for home & office.",
    cta_text: "Explore Vastu Guide",
    cta_link: "/vastu",
    badge_text: "Ancient Vedic Architecture",
    badge_rating: "16 Zones",
    image_url: "/images/readings-vastu.jpg",
    bg_gradient: "from-[#fffdf0] via-[#fdf6cc] to-[#fce48b]",
    border_color: "border-[#ebd36a]",
  },
];

const DEFAULT_CMS_DATA: HomePageCMSData = {
  cinematic_hero_slides: DEFAULT_CINEMATIC_SLIDES,
  hero_slides: DEFAULT_SLIDES,
  hero_eyebrow: "Explore the Horoscope",
  hero_title_line1: "WELCOME TO THE",
  hero_title_line2: "WORLD OF",
  hero_title_highlight: "ASTROLOGY",
  hero_description:
    "Learn about astrology, zodiac signs, retrogrades, and more! Your world becomes clear once you understand how the universe influences it.",
  hero_cta_primary_text: "Find an Astrologer",
  hero_cta_primary_link: "/astrologers",
  hero_cta_secondary_text: "Kundli Matching",
  hero_cta_secondary_link: "/kundli-matching",
  hero_chakra_image_url: "/zodiac-chakra.png",
  hero_chakra_speed_seconds: 60,
  hero_chakra_enabled: true,
  hero_cards: [
    { title: "Zodiac Signs", subtitle: "READ MORE", link: "/rashi-calculator", icon: "zodiac" },
    { title: "Chinese Signs", subtitle: "READ MORE", link: "modal:chinese", icon: "chinese" },
    { title: "Planets", subtitle: "READ MORE", link: "/kundli", icon: "planets" },
    { title: "Houses", subtitle: "READ MORE", link: "/kp-calculator", icon: "houses" },
  ],
  trust_stats: [
    { value: "100%", label: "VERIFIED JYOTISHIS" },
    { value: "NASA JPL", label: "EPHEMERIS PRECISION" },
    { value: "24×7", label: "PRIVATE & ENCRYPTED" },
  ],
  services_eyebrow: "What we offer",
  services_title: "What you can ask about",
  services_description: "Traditional methods, interpreted by people who practise them every day.",
  how_it_works_badge: "How it works",
  how_it_works_title: "Three steps to clarity",
  step1_title: "Pick your astrologer",
  step1_body: "Browse verified profiles, languages spoken, specialties, and real reviews.",
  step2_title: "Recharge your wallet",
  step2_body: "Transparent per-minute rates. Add what you need via UPI or card.",
  step3_title: "Connect instantly",
  step3_body: "Start a private 1-on-1 chat or audio/video call. No waiting rooms.",
  cta_badge: "Get started today",
  cta_title: "Ready when you are",
  cta_description:
    "Create an account, add your birth details once, and every reading after that is a click away.",
  cta_primary_text: "Get started — it's free",
  cta_primary_link: "/register",
  cta_secondary_text: "Browse astrologers",
  cta_secondary_link: "/astrologers",
};

export default function HomepageCMSPage() {
  const { ready } = useRequireAuth({ roles: ["admin", "super_admin"], signInPath: "/login" });
  const queryClient = useQueryClient();

  const [activeTab, setActiveTab] = React.useState<ActiveTab>("cinematic");
  const [formData, setFormData] = React.useState<HomePageCMSData>(DEFAULT_CMS_DATA);
  const [isDirty, setIsDirty] = React.useState(false);
  const [isUploading, setIsUploading] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const cinematicFileInputRef = React.useRef<HTMLInputElement>(null);
  const [cinematicUploadTarget, setCinematicUploadTarget] = React.useState<{
    index: number;
    field: "photo" | "thumb";
  } | null>(null);

  const { data: serverData, isLoading, error } = useQuery({
    queryKey: ["admin", "cms", "homepage"],
    queryFn: cmsAdminApi.getHomepage,
    enabled: ready,
    retry: 2,
  });

  // Sync formData with serverData once fetched
  React.useEffect(() => {
    if (serverData) {
      setFormData({
        ...serverData,
        cinematic_hero_slides:
          serverData.cinematic_hero_slides && serverData.cinematic_hero_slides.length > 0
            ? serverData.cinematic_hero_slides
            : DEFAULT_CINEMATIC_SLIDES,
      });
    }
  }, [serverData]);

  const updateCinematicSlide = <K extends keyof CinematicHeroSlideConfig>(
    index: number,
    field: K,
    value: CinematicHeroSlideConfig[K],
  ) => {
    setFormData((prev) => {
      if (!prev) return prev;
      const slides = [...(prev.cinematic_hero_slides || DEFAULT_CINEMATIC_SLIDES)];
      if (slides[index]) {
        slides[index] = { ...slides[index], [field]: value };
      }
      return { ...prev, cinematic_hero_slides: slides };
    });
    setIsDirty(true);
  };

  const addCinematicSlide = () => {
    setFormData((prev) => {
      if (!prev) return prev;
      const slides = [...(prev.cinematic_hero_slides || DEFAULT_CINEMATIC_SLIDES)];
      const newSlide: CinematicHeroSlideConfig = {
        id: `slide-${Date.now()}`,
        photo: "/images/home-cinematic/hero-1.webp",
        position: "center 50%",
        thumb: "/images/home-cinematic/rail-1.webp",
        layout: "one",
        title_en: "NEW HEADLINE",
        title_bn: "নতুন শিরোনাম",
        title_hi: "नई शीर्षक",
        heading_en: "Vedic Wisdom",
        heading_bn: "বৈদিক জ্ঞান",
        heading_hi: "वैदिक ज्ञान",
        description_en: "Explore ancient astrology remedies and guidance tailored for you.",
        description_bn: "আপনার জন্য তৈরি প্রাচীন বৈদিক প্রতিকার এবং সঠিক দিশা জানুন।",
        description_hi: "अपने लिए प्राचीन वैदिक ज्योतिषीय उपाय और मार्गदर्शन प्राप्त करें।",
      };
      return { ...prev, cinematic_hero_slides: [...slides, newSlide] };
    });
    setIsDirty(true);
  };

  const removeCinematicSlide = (index: number) => {
    setFormData((prev) => {
      if (!prev) return prev;
      const slides = [...(prev.cinematic_hero_slides || DEFAULT_CINEMATIC_SLIDES)];
      slides.splice(index, 1);
      return { ...prev, cinematic_hero_slides: slides };
    });
    setIsDirty(true);
  };

  const handleCinematicFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !cinematicUploadTarget) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file (PNG, JPG, WebP, SVG).");
      return;
    }

    try {
      setIsUploading(true);
      toast.loading("Uploading slide image to media server...", { id: "uploading-cinematic-img" });
      const res = await cmsAdminApi.uploadImage(file);
      updateCinematicSlide(cinematicUploadTarget.index, cinematicUploadTarget.field, res.url);
      toast.success("Slide image uploaded successfully!", { id: "uploading-cinematic-img" });
    } catch (err: unknown) {
      const msg = err instanceof ApiError ? err.message : "Failed to upload slide image.";
      toast.error(msg, { id: "uploading-cinematic-img" });
    } finally {
      setIsUploading(false);
      setCinematicUploadTarget(null);
      if (cinematicFileInputRef.current) cinematicFileInputRef.current.value = "";
    }
  };

  const updateField = <K extends keyof HomePageCMSData>(key: K, value: HomePageCMSData[K]) => {
    setFormData((prev) => {
      if (!prev) return prev;
      return { ...prev, [key]: value };
    });
    setIsDirty(true);
  };

  const updateCard = (index: number, field: "title" | "subtitle" | "link" | "icon", value: string) => {
    setFormData((prev) => {
      if (!prev) return prev;
      const nextCards = [...prev.hero_cards];
      if (nextCards[index]) {
        nextCards[index] = { ...nextCards[index], [field]: value };
      }
      return { ...prev, hero_cards: nextCards };
    });
    setIsDirty(true);
  };

  const updateStat = (index: number, field: "value" | "label", value: string) => {
    setFormData((prev) => {
      if (!prev) return prev;
      const nextStats = [...prev.trust_stats];
      if (nextStats[index]) {
        nextStats[index] = { ...nextStats[index], [field]: value };
      }
      return { ...prev, trust_stats: nextStats };
    });
    setIsDirty(true);
  };

  const updateSlide = <K extends keyof HeroSlideConfig>(index: number, field: K, value: HeroSlideConfig[K]) => {
    setFormData((prev) => {
      if (!prev) return prev;
      const slides = [...(prev.hero_slides || DEFAULT_SLIDES)];
      if (slides[index]) {
        slides[index] = { ...slides[index], [field]: value };
      }
      return { ...prev, hero_slides: slides };
    });
    setIsDirty(true);
  };

  const addSlide = () => {
    setFormData((prev) => {
      if (!prev) return prev;
      const slides = [...(prev.hero_slides || DEFAULT_SLIDES)];
      const newSlide: HeroSlideConfig = {
        id: `slide-${Date.now()}`,
        title: "New Featured Service",
        subtitle: "Consult expert astrologers today",
        description: "Get personalized guidance from India's most verified Vedic scholars.",
        cta_text: "Consult Now",
        cta_link: "/astrologers",
        badge_text: "Verified Platform",
        badge_rating: "4.9/5",
        image_url: "/images/hero-couple.jpg",
        bg_gradient: "from-[#fffbf0] via-[#fff8dc] to-[#fceeb5]",
        border_color: "border-[#ebd881]",
      };
      return { ...prev, hero_slides: [...slides, newSlide] };
    });
    setIsDirty(true);
  };

  const removeSlide = (index: number) => {
    setFormData((prev) => {
      if (!prev) return prev;
      const slides = [...(prev.hero_slides || DEFAULT_SLIDES)];
      slides.splice(index, 1);
      return { ...prev, hero_slides: slides };
    });
    setIsDirty(true);
  };

  const saveMutation = useMutation<HomePageCMSData, unknown, HomePageCMSData>({
    mutationFn: (data: HomePageCMSData) => cmsAdminApi.updateHomepage(data),
    onSuccess: (updated: HomePageCMSData) => {
      setFormData(updated);
      setIsDirty(false);
      queryClient.setQueryData(["admin", "cms", "homepage"], updated);
      toast.success("Homepage content saved and live on site!", {
        description: "All changes are immediately reflected on the homepage.",
      });
    },
    onError: (err: unknown) => {
      const msg = err instanceof ApiError ? err.message : "Failed to save homepage changes.";
      toast.error(msg);
    },
  });

  const resetMutation = useMutation<HomePageCMSData, unknown, void>({
    mutationFn: () => cmsAdminApi.resetHomepage(),
    onSuccess: (resetted: HomePageCMSData) => {
      setFormData(resetted);
      setIsDirty(false);
      queryClient.setQueryData(["admin", "cms", "homepage"], resetted);
      toast.success("Homepage restored to factory defaults.");
    },
    onError: (err: unknown) => {
      const msg = err instanceof ApiError ? err.message : "Failed to reset homepage content.";
      toast.error(msg);
    },
  });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file (PNG, JPG, WebP, SVG).");
      return;
    }

    try {
      setIsUploading(true);
      toast.loading("Uploading image to media server...", { id: "uploading-img" });
      const res = await cmsAdminApi.uploadImage(file);
      updateField("hero_chakra_image_url", res.url);
      toast.success("Image uploaded successfully!", { id: "uploading-img" });
    } catch (err: unknown) {
      const msg = err instanceof ApiError ? err.message : "Failed to upload image.";
      toast.error(msg, { id: "uploading-img" });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  if (!ready) return <LoadingBlock />;

  return (
    <>
      <PanelHeader
        title="Homepage CMS & Theme Customizer"
        description="Full control over hero typography, texts, action buttons, feature cards, and the rotating celestial zodiac chakra — exactly like Shopify / WordPress theme customizers."
        action={
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://astra-astrology-web.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-border/80 hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
            >
              <ExternalLink className="size-3.5" />
              Live Site
            </a>

            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                if (confirm("Are you sure you want to restore factory default copy and imagery?")) {
                  resetMutation.mutate();
                }
              }}
              disabled={resetMutation.isPending || saveMutation.isPending}
              className="text-xs"
            >
              <RefreshCw className={`size-3.5 mr-1.5 ${resetMutation.isPending ? "animate-spin" : ""}`} />
              Reset Defaults
            </Button>

            <Button
              size="sm"
              onClick={() => formData && saveMutation.mutate(formData)}
              disabled={!isDirty || saveMutation.isPending}
              className="text-xs shadow-glow"
            >
              <Save className={`size-3.5 mr-1.5 ${saveMutation.isPending ? "animate-spin" : ""}`} />
              {saveMutation.isPending ? "Saving..." : isDirty ? "Save Changes *" : "Saved"}
            </Button>
          </div>
        }
      />

      {/* Sync / Loading notice */}
      {isLoading && (
        <div className="mb-4 flex items-center gap-2 rounded-xl bg-blue-500/10 border border-blue-500/20 px-4 py-2 text-xs font-medium text-blue-600 dark:text-blue-400">
          <RefreshCw className="size-3.5 animate-spin" />
          Syncing with server CMS configuration...
        </div>
      )}

      {error && (
        <Alert tone="error" className="mb-4">
          Notice: {(error as ApiError).message || "Could not sync server"}. Showing default content editor — you can still customize and click "Save Changes" to publish.
        </Alert>
      )}

      {/* Unsaved indicator banner */}
      {isDirty && (
        <div className="mb-4 flex items-center justify-between rounded-xl bg-amber-500/10 border border-amber-500/30 px-4 py-2.5 text-xs font-medium text-amber-700 dark:text-amber-400">
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-amber-500 animate-pulse" />
            You have unsaved changes. Don't forget to click "Save Changes" to publish.
          </span>
          <Button
            size="sm"
            onClick={() => saveMutation.mutate(formData)}
            disabled={saveMutation.isPending}
            className="h-7 text-xs px-2.5"
          >
            Publish Now
          </Button>
        </div>
      )}

      {/* Tabs Bar */}
      <div className="mb-6 inline-flex rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1.5 gap-1.5 shadow-xs overflow-x-auto max-w-full">
        {[
          { id: "cinematic", label: "Cinematic Hero Slides", icon: Sparkles },
          { id: "slides", label: "Spotlight Banners", icon: Layers },
          { id: "hero", label: "Hero Typography", icon: Sliders },
          { id: "chakra", label: "Celestial Chakra Wheel", icon: RotateCw },
          { id: "cards", label: "2x2 Feature Cards", icon: Layers },
          { id: "stats", label: "Trust Metrics", icon: Award },
          { id: "services", label: "Services & Steps", icon: BookOpen },
          { id: "cta", label: "CTA Banner", icon: Flame },
        ].map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id as ActiveTab)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all cursor-pointer ${
                active
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <Icon className="size-3.5" />
              {label}
            </button>
          );
        })}
      </div>

      {/* Hidden file input for cinematic slide image uploads */}
      <input
        type="file"
        ref={cinematicFileInputRef}
        accept="image/*"
        onChange={handleCinematicFileChange}
        className="hidden"
      />

      {/* ────────────────────────────────────────── TAB: CINEMATIC HERO SLIDES */}
      {activeTab === "cinematic" && (
        <div className="grid gap-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-foreground">
                Cinematic Hero Slides ({formData.cinematic_hero_slides?.length || DEFAULT_CINEMATIC_SLIDES.length})
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Topmost full-bleed interactive 100vh hero slides. Edit titles (Bengali, English, Hindi), background imagery, and side rail details live.
              </p>
            </div>
            <Button size="sm" onClick={addCinematicSlide} className="text-xs">
              + Add Cinematic Slide
            </Button>
          </div>

          <div className="space-y-6">
            {(formData.cinematic_hero_slides || DEFAULT_CINEMATIC_SLIDES).map((slide, idx) => (
              <Card key={slide.id || idx} className="overflow-hidden border border-border/70">
                <CardHeader className="bg-muted/40 py-3.5 px-4 flex flex-row items-center justify-between border-b border-border/50">
                  <div className="flex items-center gap-3">
                    <span className="flex size-7 items-center justify-center rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 font-bold text-xs">
                      {idx + 1}
                    </span>
                    <div>
                      <div className="font-bold text-sm text-foreground flex items-center gap-2">
                        <span>{slide.title_bn || slide.title_en}</span>
                        <span className="text-xs text-muted-foreground font-normal">({slide.title_en})</span>
                      </div>
                      <div className="text-xs text-muted-foreground font-mono">ID: {slide.id || `slide-${idx + 1}`}</div>
                    </div>
                  </div>
                  {(formData.cinematic_hero_slides || DEFAULT_CINEMATIC_SLIDES).length > 1 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeCinematicSlide(idx)}
                      className="h-7 text-xs text-destructive hover:bg-destructive/10"
                    >
                      Delete Slide
                    </Button>
                  )}
                </CardHeader>
                <CardBody className="p-5 space-y-5">
                  {/* Background & Thumbnail imagery */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
                    <div className="space-y-3">
                      <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Background Image (Hero Slide)
                      </div>
                      {slide.photo && (
                        <div className="relative w-full h-36 rounded-lg overflow-hidden border border-border bg-black/10">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={slide.photo}
                            alt="Background preview"
                            className="w-full h-full object-cover"
                            style={{ objectPosition: slide.position || "center center" }}
                          />
                        </div>
                      )}
                      <Field label="Background Image URL" hint="Direct link or upload a high-res image">
                        <div className="flex gap-2">
                          <Input
                            value={slide.photo}
                            onChange={(e) => updateCinematicSlide(idx, "photo", e.target.value)}
                            placeholder="/images/home-cinematic/hero-1.webp"
                            className="font-mono text-xs"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={isUploading}
                            onClick={() => {
                              setCinematicUploadTarget({ index: idx, field: "photo" });
                              cinematicFileInputRef.current?.click();
                            }}
                            className="shrink-0 text-xs"
                          >
                            <Upload className="size-3.5 mr-1.5" />
                            Upload
                          </Button>
                        </div>
                      </Field>
                      <Field label="Background Position" hint="CSS object-position (e.g. center 62%)">
                        <Input
                          value={slide.position || "center 50%"}
                          onChange={(e) => updateCinematicSlide(idx, "position", e.target.value)}
                          placeholder="center 62%"
                          className="font-mono text-xs"
                        />
                      </Field>
                    </div>

                    <div className="space-y-3">
                      <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Rail Thumbnail Image
                      </div>
                      {slide.thumb && (
                        <div className="relative size-36 rounded-full overflow-hidden border-2 border-amber-400 mx-auto shadow-md">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={slide.thumb}
                            alt="Thumbnail preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <Field label="Thumbnail URL" hint="Direct link or upload a circular thumbnail">
                        <div className="flex gap-2">
                          <Input
                            value={slide.thumb || ""}
                            onChange={(e) => updateCinematicSlide(idx, "thumb", e.target.value)}
                            placeholder="/images/home-cinematic/rail-1.webp"
                            className="font-mono text-xs"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={isUploading}
                            onClick={() => {
                              setCinematicUploadTarget({ index: idx, field: "thumb" });
                              cinematicFileInputRef.current?.click();
                            }}
                            className="shrink-0 text-xs"
                          >
                            <Upload className="size-3.5 mr-1.5" />
                            Upload
                          </Button>
                        </div>
                      </Field>
                      <Field label="Layout Style" hint="One line (8.25vw) or two stacked lines (9.6vw)">
                        <select
                          value={slide.layout || "one"}
                          onChange={(e) => updateCinematicSlide(idx, "layout", e.target.value as "one" | "two")}
                          className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-xs shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        >
                          <option value="one">Single Line (one)</option>
                          <option value="two">Two Stacked Lines (two)</option>
                        </select>
                      </Field>
                    </div>
                  </div>

                  {/* Multilingual Titles */}
                  <div className="space-y-3 pt-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Hero Slide Titles (Headline Text)
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Field label="Bengali Title (বাংলা)" hint="Separate lines by Enter for stacked layout">
                        <textarea
                          rows={2}
                          value={slide.title_bn}
                          onChange={(e) => updateCinematicSlide(idx, "title_bn", e.target.value)}
                          placeholder="ডিভাইনলিংকে স্বাগতম"
                          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        />
                      </Field>
                      <Field label="English Title" hint="Separate lines by Enter for stacked layout">
                        <textarea
                          rows={2}
                          value={slide.title_en}
                          onChange={(e) => updateCinematicSlide(idx, "title_en", e.target.value)}
                          placeholder="WELCOME TO DIVINLINK"
                          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        />
                      </Field>
                      <Field label="Hindi Title (हिन्दी)" hint="Separate lines by Enter for stacked layout">
                        <textarea
                          rows={2}
                          value={slide.title_hi}
                          onChange={(e) => updateCinematicSlide(idx, "title_hi", e.target.value)}
                          placeholder="डिवाइनलिंक में स्वागत"
                          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        />
                      </Field>
                    </div>
                  </div>

                  {/* Side Rail Headings & Descriptions */}
                  <div className="space-y-3 pt-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Side Rail Details & Captions
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Field label="Bengali Subheading">
                        <Input
                          value={slide.heading_bn || ""}
                          onChange={(e) => updateCinematicSlide(idx, "heading_bn", e.target.value)}
                          placeholder="ডিভাইনলিংক আবিষ্কার করুন"
                        />
                      </Field>
                      <Field label="English Subheading">
                        <Input
                          value={slide.heading_en || ""}
                          onChange={(e) => updateCinematicSlide(idx, "heading_en", e.target.value)}
                          placeholder="Discover DivinLink"
                        />
                      </Field>
                      <Field label="Hindi Subheading">
                        <Input
                          value={slide.heading_hi || ""}
                          onChange={(e) => updateCinematicSlide(idx, "heading_hi", e.target.value)}
                          placeholder="डिवाइनलिंक को जानें"
                        />
                      </Field>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Field label="Bengali Description">
                        <textarea
                          rows={2}
                          value={slide.description_bn || ""}
                          onChange={(e) => updateCinematicSlide(idx, "description_bn", e.target.value)}
                          placeholder="যাচাই করা বৈদিক জ্যোতিষী..."
                          className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        />
                      </Field>
                      <Field label="English Description">
                        <textarea
                          rows={2}
                          value={slide.description_en || ""}
                          onChange={(e) => updateCinematicSlide(idx, "description_en", e.target.value)}
                          placeholder="Verified Vedic astrologers..."
                          className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        />
                      </Field>
                      <Field label="Hindi Description">
                        <textarea
                          rows={2}
                          value={slide.description_hi || ""}
                          onChange={(e) => updateCinematicSlide(idx, "description_hi", e.target.value)}
                          placeholder="सत्यापित वैदिक ज्योतिषी..."
                          className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        />
                      </Field>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button size="sm" onClick={addCinematicSlide} variant="outline" className="text-xs">
              + Add Cinematic Slide
            </Button>
          </div>
        </div>
      )}

      {/* ────────────────────────────────────────── TAB 0: HERO BANNERS & SLIDES */}
      {activeTab === "slides" && (
        <div className="grid gap-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-foreground">
                Hero Banners & Slides ({formData.hero_slides?.length || DEFAULT_SLIDES.length})
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                These slides auto-rotate automatically on the homepage every 5 seconds. Each slide links to a specific service.
              </p>
            </div>
            <Button size="sm" onClick={addSlide} className="text-xs">
              + Add Slide
            </Button>
          </div>

          <div className="space-y-4">
            {(formData.hero_slides || DEFAULT_SLIDES).map((slide, idx) => (
              <Card key={slide.id || idx} className="overflow-hidden">
                <CardHeader className="bg-muted/40 py-3 px-4 flex flex-row items-center justify-between border-b border-border/50">
                  <div className="flex items-center gap-2">
                    <span className="flex size-6 items-center justify-center rounded-full bg-primary/20 text-primary font-bold text-xs">
                      {idx + 1}
                    </span>
                    <span className="font-bold text-sm text-foreground">
                      {slide.title} — {slide.subtitle}
                    </span>
                  </div>
                  {(formData.hero_slides || DEFAULT_SLIDES).length > 1 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeSlide(idx)}
                      className="h-7 text-xs text-destructive hover:bg-destructive/10"
                    >
                      Delete Slide
                    </Button>
                  )}
                </CardHeader>
                <CardBody className="p-4 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Field label="Title (Line 1)">
                      <Input
                        value={slide.title}
                        onChange={(e) => updateSlide(idx, "title", e.target.value)}
                        placeholder="Enjoy your relationship"
                      />
                    </Field>
                    <Field label="Subtitle (Line 2)">
                      <Input
                        value={slide.subtitle}
                        onChange={(e) => updateSlide(idx, "subtitle", e.target.value)}
                        placeholder="don't stress over it"
                      />
                    </Field>
                  </div>

                  <Field label="Description">
                    <Input
                      value={slide.description || ""}
                      onChange={(e) => updateSlide(idx, "description", e.target.value)}
                      placeholder="Talk to India's top Vedic astrologers..."
                    />
                  </Field>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Field label="CTA Button Text">
                      <Input
                        value={slide.cta_text}
                        onChange={(e) => updateSlide(idx, "cta_text", e.target.value)}
                        placeholder="Consult for FREE"
                      />
                    </Field>
                    <Field label="CTA Button Link">
                      <Input
                        value={slide.cta_link}
                        onChange={(e) => updateSlide(idx, "cta_link", e.target.value)}
                        placeholder="/astrologers"
                      />
                    </Field>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Field label="Badge Text">
                      <Input
                        value={slide.badge_text}
                        onChange={(e) => updateSlide(idx, "badge_text", e.target.value)}
                        placeholder="India's Best Astrology Platform"
                      />
                    </Field>
                    <Field label="Badge Rating / Note">
                      <Input
                        value={slide.badge_rating || ""}
                        onChange={(e) => updateSlide(idx, "badge_rating", e.target.value)}
                        placeholder="4.9/5"
                      />
                    </Field>
                    <Field label="Image URL">
                      <Input
                        value={slide.image_url}
                        onChange={(e) => updateSlide(idx, "image_url", e.target.value)}
                        placeholder="/images/hero-couple.jpg"
                      />
                    </Field>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button size="sm" onClick={addSlide} variant="outline" className="text-xs">
              + Add Another Slide
            </Button>
            <Button
              size="sm"
              onClick={() => saveMutation.mutate(formData)}
              disabled={saveMutation.isPending}
              className="text-xs"
            >
              {saveMutation.isPending ? "Saving..." : "Save All Banners"}
            </Button>
          </div>
        </div>
      )}

      {/* ────────────────────────────────────────── TAB 1: HERO & TYPOGRAPHY */}
      {activeTab === "hero" && (
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Sparkles className="size-4 text-brand-600" />
                Hero Headline & Typography
              </CardTitle>
              <CardDescription>
                Customize the main header texts that every visitor sees on the homepage above the fold.
              </CardDescription>
            </CardHeader>
            <CardBody className="space-y-4">
              <Field label="Eyebrow Tagline" hint="Appears above the main headline in terracotta font">
                <Input
                  value={formData.hero_eyebrow}
                  onChange={(e) => updateField("hero_eyebrow", e.target.value)}
                  placeholder="Explore the Horoscope"
                />
              </Field>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Field label="Headline Line 1" hint="First row of main hero title">
                  <Input
                    value={formData.hero_title_line1}
                    onChange={(e) => updateField("hero_title_line1", e.target.value)}
                    placeholder="WELCOME TO THE"
                  />
                </Field>
                <Field label="Headline Line 2" hint="Second row prefix">
                  <Input
                    value={formData.hero_title_line2}
                    onChange={(e) => updateField("hero_title_line2", e.target.value)}
                    placeholder="WORLD OF"
                  />
                </Field>
                <Field label="Highlighted Accent Word" hint="Rendered in decorative luxury terracotta font">
                  <Input
                    value={formData.hero_title_highlight}
                    onChange={(e) => updateField("hero_title_highlight", e.target.value)}
                    placeholder="ASTROLOGY"
                  />
                </Field>
              </div>

              {/* Live Preview Box */}
              <div className="rounded-xl border border-border/60 bg-[#fffaf5] dark:bg-[#1a1622] p-6 text-center">
                <span className="text-xs font-serif italic tracking-wide text-[#b06d4e]">
                  {formData.hero_eyebrow || "Explore the Horoscope"}
                </span>
                <h2 className="mt-2 text-2xl md:text-3xl font-black text-[#4D4664] dark:text-zinc-100">
                  {formData.hero_title_line1 || "WELCOME TO THE"}<br />
                  <span>{formData.hero_title_line2 || "WORLD OF"} </span>
                  <span className="font-serif font-bold text-[#b06d4e]">
                    {formData.hero_title_highlight || "ASTROLOGY"} ✦
                  </span>
                </h2>
              </div>

              <Field label="Hero Subtitle / Description" hint="Introductory paragraph under headline">
                <textarea
                  rows={3}
                  value={formData.hero_description}
                  onChange={(e) => updateField("hero_description", e.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="Learn about astrology, zodiac signs..."
                />
              </Field>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="rounded-lg border border-border/60 p-4 space-y-3 bg-muted/20">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Primary CTA Button
                  </span>
                  <Field label="Button Text">
                    <Input
                      value={formData.hero_cta_primary_text}
                      onChange={(e) => updateField("hero_cta_primary_text", e.target.value)}
                      placeholder="Find an Astrologer"
                    />
                  </Field>
                  <Field label="Button Destination Link">
                    <Input
                      value={formData.hero_cta_primary_link}
                      onChange={(e) => updateField("hero_cta_primary_link", e.target.value)}
                      placeholder="/astrologers"
                    />
                  </Field>
                </div>

                <div className="rounded-lg border border-border/60 p-4 space-y-3 bg-muted/20">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Secondary CTA Button
                  </span>
                  <Field label="Button Text">
                    <Input
                      value={formData.hero_cta_secondary_text}
                      onChange={(e) => updateField("hero_cta_secondary_text", e.target.value)}
                      placeholder="Kundli Matching"
                    />
                  </Field>
                  <Field label="Button Destination Link">
                    <Input
                      value={formData.hero_cta_secondary_link}
                      onChange={(e) => updateField("hero_cta_secondary_link", e.target.value)}
                      placeholder="/kundli-matching"
                    />
                  </Field>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      )}

      {/* ────────────────────────────────────────── TAB 2: CELESTIAL CHAKRA WHEEL */}
      {activeTab === "chakra" && (
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <RotateCw className="size-4 text-brand-600" />
                Animated Celestial Zodiac Chakra Wheel
              </CardTitle>
              <CardDescription>
                Customize the sacred astrological chakra wheel displayed on the right of the hero section.
              </CardDescription>
            </CardHeader>
            <CardBody className="space-y-6">
              <div className="flex flex-col lg:flex-row items-center gap-8 p-6 rounded-2xl border border-border/60 bg-[#fffaf5] dark:bg-[#181520]">
                {/* Visual Wheel Preview */}
                <div className="relative size-56 sm:size-64 shrink-0 flex items-center justify-center rounded-full bg-gradient-to-tr from-[#f6d7c2]/40 via-[#faebd9]/30 to-[#f9e5a8]/30 shadow-inner">
                  {formData.hero_chakra_image_url ? (
                    <div
                      className={`relative size-48 sm:size-52 ${
                        formData.hero_chakra_enabled ? "animate-spin" : ""
                      }`}
                      style={{
                        animationDuration: `${formData.hero_chakra_speed_seconds || 60}s`,
                      }}
                    >
                      <img
                        src={formData.hero_chakra_image_url}
                        alt="Chakra Preview"
                        className="size-full object-contain select-none"
                      />
                    </div>
                  ) : (
                    <div className="text-xs text-muted-foreground">No image set</div>
                  )}
                  <span className="absolute bottom-2 text-[10px] font-semibold bg-background/80 backdrop-blur px-2 py-0.5 rounded-full border border-border">
                    {formData.hero_chakra_enabled
                      ? `${formData.hero_chakra_speed_seconds}s per revolution`
                      : "Rotation Disabled"}
                  </span>
                </div>

                {/* Controls */}
                <div className="flex-1 w-full space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-border/60">
                    <div>
                      <h4 className="text-sm font-semibold">Enable Rotation Animation</h4>
                      <p className="text-xs text-muted-foreground">
                        Turn kinetic astrological rotation on or off
                      </p>
                    </div>
                    <Switch
                      checked={formData.hero_chakra_enabled}
                      onChange={(checked: boolean) => updateField("hero_chakra_enabled", checked)}
                    />
                  </div>

                  <Field
                    label="Rotation Speed (Seconds per 360° turn)"
                    hint="Lower is faster (e.g. 30s = energetic, 60s = majestic, 120s = calm)"
                  >
                    <div className="flex items-center gap-4">
                      <input
                        type="range"
                        min={10}
                        max={180}
                        step={5}
                        value={formData.hero_chakra_speed_seconds}
                        onChange={(e) =>
                          updateField("hero_chakra_speed_seconds", Number(e.target.value))
                        }
                        className="w-full accent-primary cursor-pointer"
                      />
                      <span className="w-16 font-mono text-xs font-bold text-center px-2 py-1 bg-muted rounded border border-border">
                        {formData.hero_chakra_speed_seconds}s
                      </span>
                    </div>
                  </Field>

                  <Field label="Chakra Image Source URL" hint="Direct image link or upload a custom image">
                    <div className="flex gap-2">
                      <Input
                        value={formData.hero_chakra_image_url}
                        onChange={(e) => updateField("hero_chakra_image_url", e.target.value)}
                        placeholder="/zodiac-chakra.png"
                        className="font-mono text-xs"
                      />
                      <input
                        type="file"
                        ref={fileInputRef}
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isUploading}
                        className="shrink-0 text-xs"
                      >
                        <Upload className="size-3.5 mr-1.5" />
                        {isUploading ? "Uploading..." : "Upload File"}
                      </Button>
                    </div>
                  </Field>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => updateField("hero_chakra_image_url", "/zodiac-chakra.png")}
                      className="text-xs text-muted-foreground hover:text-foreground"
                    >
                      Use Built-in Sacred Mandala (/zodiac-chakra.png)
                    </Button>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      )}

      {/* ────────────────────────────────────────── TAB 3: 2x2 FEATURE CARDS */}
      {activeTab === "cards" && (
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Layers className="size-4 text-brand-600" />
                2x2 Hero Feature Cards
              </CardTitle>
              <CardDescription>
                Customize the 4 interactive quick-action cards in the hero section (title, badge, target URL, icon).
              </CardDescription>
            </CardHeader>
            <CardBody>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {formData.hero_cards.map((card, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-border/70 p-4 space-y-3 bg-card shadow-sm hover:border-primary/40 transition-colors"
                  >
                    <div className="flex items-center justify-between border-b border-border/50 pb-2">
                      <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                        <span className="flex size-5 items-center justify-center rounded-full bg-primary/10 text-[10px]">
                          {idx + 1}
                        </span>
                        Card #{idx + 1}
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        Icon: {card.icon}
                      </span>
                    </div>

                    <Field label="Card Title">
                      <Input
                        value={card.title}
                        onChange={(e) => updateCard(idx, "title", e.target.value)}
                        placeholder="Zodiac Signs"
                      />
                    </Field>

                    <Field label="Action Label">
                      <Input
                        value={card.subtitle}
                        onChange={(e) => updateCard(idx, "subtitle", e.target.value)}
                        placeholder="READ MORE"
                      />
                    </Field>

                    <Field
                      label="Link / Action"
                      hint="Path like /rashi-calculator or 'modal:chinese' to open Chinese Zodiac modal"
                    >
                      <Input
                        value={card.link}
                        onChange={(e) => updateCard(idx, "link", e.target.value)}
                        placeholder="/rashi-calculator"
                      />
                    </Field>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>
      )}

      {/* ────────────────────────────────────────── TAB 4: TRUST METRICS */}
      {activeTab === "stats" && (
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Award className="size-4 text-brand-600" />
                Trust Statistics Strip
              </CardTitle>
              <CardDescription>
                Customize the 3 social proof metrics placed right under the hero section.
              </CardDescription>
            </CardHeader>
            <CardBody>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {formData.trust_stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-border/70 p-4 space-y-3 bg-card shadow-sm"
                  >
                    <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                      Stat #{idx + 1}
                    </span>
                    <Field label="Metric Value (Number / Rating)">
                      <Input
                        value={stat.value}
                        onChange={(e) => updateStat(idx, "value", e.target.value)}
                        placeholder="100%"
                        className="font-bold font-mono text-base"
                      />
                    </Field>
                    <Field label="Metric Label / Subtitle">
                      <Input
                        value={stat.label}
                        onChange={(e) => updateStat(idx, "label", e.target.value)}
                        placeholder="VERIFIED JYOTISHIS"
                      />
                    </Field>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>
      )}

      {/* ────────────────────────────────────────── TAB 5: SERVICES & STEPS */}
      {activeTab === "services" && (
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <BookOpen className="size-4 text-brand-600" />
                "What You Can Ask About" & "How It Works"
              </CardTitle>
              <CardDescription>
                Customize section headers and the 3 onboarding steps for clients.
              </CardDescription>
            </CardHeader>
            <CardBody className="space-y-6">
              {/* Services Header */}
              <div className="space-y-4 rounded-xl border border-border/60 p-4 bg-muted/20">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Services Section Header
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field label="Eyebrow Badge">
                    <Input
                      value={formData.services_eyebrow}
                      onChange={(e) => updateField("services_eyebrow", e.target.value)}
                      placeholder="What we offer"
                    />
                  </Field>
                  <Field label="Section Title">
                    <Input
                      value={formData.services_title}
                      onChange={(e) => updateField("services_title", e.target.value)}
                      placeholder="What you can ask about"
                    />
                  </Field>
                </div>
                <Field label="Section Subtitle">
                  <Input
                    value={formData.services_description}
                    onChange={(e) => updateField("services_description", e.target.value)}
                    placeholder="Traditional methods, interpreted by people..."
                  />
                </Field>
              </div>

              {/* How it works 3 steps */}
              <div className="space-y-4 rounded-xl border border-border/60 p-4 bg-muted/20">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  How It Works (3 Steps)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-2">
                  <Field label="Badge Text">
                    <Input
                      value={formData.how_it_works_badge}
                      onChange={(e) => updateField("how_it_works_badge", e.target.value)}
                      placeholder="How it works"
                    />
                  </Field>
                  <Field label="Headline">
                    <Input
                      value={formData.how_it_works_title}
                      onChange={(e) => updateField("how_it_works_title", e.target.value)}
                      placeholder="Three steps to clarity"
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="rounded-lg border border-border bg-card p-3.5 space-y-2">
                    <span className="text-xs font-bold text-primary">Step 1</span>
                    <Field label="Title">
                      <Input
                        value={formData.step1_title}
                        onChange={(e) => updateField("step1_title", e.target.value)}
                        placeholder="Pick your astrologer"
                      />
                    </Field>
                    <Field label="Body">
                      <textarea
                        rows={2}
                        value={formData.step1_body}
                        onChange={(e) => updateField("step1_body", e.target.value)}
                        className="w-full rounded border border-border bg-background p-2 text-xs"
                      />
                    </Field>
                  </div>

                  <div className="rounded-lg border border-border bg-card p-3.5 space-y-2">
                    <span className="text-xs font-bold text-primary">Step 2</span>
                    <Field label="Title">
                      <Input
                        value={formData.step2_title}
                        onChange={(e) => updateField("step2_title", e.target.value)}
                        placeholder="Recharge your wallet"
                      />
                    </Field>
                    <Field label="Body">
                      <textarea
                        rows={2}
                        value={formData.step2_body}
                        onChange={(e) => updateField("step2_body", e.target.value)}
                        className="w-full rounded border border-border bg-background p-2 text-xs"
                      />
                    </Field>
                  </div>

                  <div className="rounded-lg border border-border bg-card p-3.5 space-y-2">
                    <span className="text-xs font-bold text-primary">Step 3</span>
                    <Field label="Title">
                      <Input
                        value={formData.step3_title}
                        onChange={(e) => updateField("step3_title", e.target.value)}
                        placeholder="Connect instantly"
                      />
                    </Field>
                    <Field label="Body">
                      <textarea
                        rows={2}
                        value={formData.step3_body}
                        onChange={(e) => updateField("step3_body", e.target.value)}
                        className="w-full rounded border border-border bg-background p-2 text-xs"
                      />
                    </Field>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      )}

      {/* ────────────────────────────────────────── TAB 6: CTA BANNER */}
      {activeTab === "cta" && (
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Flame className="size-4 text-brand-600" />
                Bottom Call-to-Action Banner
              </CardTitle>
              <CardDescription>
                Customize the high-converting conversion banner at the bottom of the homepage.
              </CardDescription>
            </CardHeader>
            <CardBody className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Badge Text">
                  <Input
                    value={formData.cta_badge}
                    onChange={(e) => updateField("cta_badge", e.target.value)}
                    placeholder="Get started today"
                  />
                </Field>
                <Field label="Main Heading">
                  <Input
                    value={formData.cta_title}
                    onChange={(e) => updateField("cta_title", e.target.value)}
                    placeholder="Ready when you are"
                  />
                </Field>
              </div>

              <Field label="Description Body">
                <textarea
                  rows={2}
                  value={formData.cta_description}
                  onChange={(e) => updateField("cta_description", e.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
                  placeholder="Create an account, add your birth details..."
                />
              </Field>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="rounded-lg border border-border/60 p-4 space-y-3 bg-muted/20">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Primary Button
                  </span>
                  <Field label="Label">
                    <Input
                      value={formData.cta_primary_text}
                      onChange={(e) => updateField("cta_primary_text", e.target.value)}
                      placeholder="Get started — it's free"
                    />
                  </Field>
                  <Field label="URL Link">
                    <Input
                      value={formData.cta_primary_link}
                      onChange={(e) => updateField("cta_primary_link", e.target.value)}
                      placeholder="/register"
                    />
                  </Field>
                </div>

                <div className="rounded-lg border border-border/60 p-4 space-y-3 bg-muted/20">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Secondary Button
                  </span>
                  <Field label="Label">
                    <Input
                      value={formData.cta_secondary_text}
                      onChange={(e) => updateField("cta_secondary_text", e.target.value)}
                      placeholder="Browse astrologers"
                    />
                  </Field>
                  <Field label="URL Link">
                    <Input
                      value={formData.cta_secondary_link}
                      onChange={(e) => updateField("cta_secondary_link", e.target.value)}
                      placeholder="/astrologers"
                    />
                  </Field>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      )}
    </>
  );
}

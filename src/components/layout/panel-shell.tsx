"use client";

import {
  Bell,
  CreditCard,
  Home,
  LogOut,
  Menu,
  Receipt,
  ScanFace,
  Search,
  Settings,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  UserRound,
  Users,
  Wallet,
  X,
  Zap,
  PanelLeftClose,
  PanelLeftOpen,
  Calendar,
  CalendarDays,
  Lock,
  Bot,
  Star,
  LayoutTemplate,
  Fingerprint,
  LifeBuoy,
  ShoppingBag,
  Package,
  Boxes,
  Tags,
  GraduationCap,
  Hand,
  MessageSquareQuote,
  Flame,
  BookOpen,
  Ticket,
  FileText,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { homeRouteForRole } from "@/lib/auth-routes";
import * as React from "react";

import { AppointmentReminder } from "@/components/appointments/reminder";
import { IncomingCallWatcher } from "@/components/call/incoming-call";
import { IncomingPujaWatcher } from "@/components/purohit/incoming-puja-watcher";
import { Avatar, Button } from "@/components/ui";
import { ThemeToggle } from "@/components/theme-toggle";
import { UlmindCredit } from "@/components/ulmind-credit";
import { playNavFeedback } from "@/lib/sound";
import { cn } from "@/lib/utils";
import { useAuth } from "@/providers/auth-provider";

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
};

const PUROHIT_NAV: NavItem[] = [
  { href: "/purohit-dashboard", label: "Purohit Dashboard", icon: Flame },
  { href: "/purohit-dashboard/pujas", label: "My Puja Catalog", icon: BookOpen },
  { href: "/purohit-dashboard/bookings", label: "Live Puja Sessions", icon: CalendarDays },
  { href: "/earnings", label: "Earnings & Payouts", icon: TrendingUp },
  { href: "/me/password", label: "Password", icon: Lock },
];

const ASTROLOGER_NAV: NavItem[] = [
  { href: "/me", label: "My Profile", icon: UserRound },
  { href: "/appointments", label: "Appointments", icon: CalendarDays },
  { href: "/earnings", label: "Earnings", icon: TrendingUp },
  { href: "/reviews", label: "Reviews & Feedback", icon: Star },
  { href: "/me/passkeys", label: "Biometric Passkey", icon: Fingerprint },
  { href: "/me/password", label: "Password", icon: Lock },
];

const ADMIN_MENU_NAV: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/astrologers", label: "Astrologers", icon: Users },
  { href: "/purohits", label: "Purohits & Pandits", icon: Flame },
  { href: "/abuse-reports", label: "Abuse Reports", icon: ShieldAlert },
  { href: "/support", label: "Support Tickets", icon: LifeBuoy },
];

const ADMIN_FINANCIAL_NAV: NavItem[] = [
  { href: "/wallets", label: "Wallets", icon: Wallet },
  { href: "/transactions", label: "Transactions", icon: Receipt },
  { href: "/payments", label: "Payments", icon: CreditCard },
  { href: "/earnings", label: "Earnings", icon: TrendingUp },
];

const ADMIN_STORE_NAV: NavItem[] = [
  { href: "/orders", label: "Remedy Orders & Dispatch", icon: Package },
  { href: "/products", label: "Astro Products", icon: ShoppingBag },
  { href: "/inventory", label: "Inventory & Alerts", icon: Boxes },
  { href: "/categories", label: "Categories & Banners", icon: Tags },
  { href: "/coupons", label: "Coupons & Discounts", icon: Ticket },
  { href: "/product-reviews", label: "Product Reviews", icon: Star },
];

const ADMIN_GURUKUL_NAV: NavItem[] = [
  { href: "/courses", label: "Gurukul Courses", icon: GraduationCap },
  { href: "/courses/enrollments", label: "Orders & Enrollments", icon: Users },
  { href: "/courses/qa", label: "Guru Jigyasa Q&A", icon: MessageSquareQuote },
  { href: "/report-store", label: "Report Store", icon: FileText },
];

const ADMIN_TOOLS_NAV: NavItem[] = [
  { href: "/homepage-cms", label: "Homepage CMS", icon: LayoutTemplate },
  { href: "/shop-cms", label: "Shop CMS", icon: ShoppingBag },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/ai-knowledge", label: "AI Astrologer Hub", icon: Bot },
  { href: "/feature-pricing", label: "Feature Pricing", icon: Sparkles },
  { href: "/face-rules", label: "Face Rules", icon: ScanFace },
  { href: "/palm-rules", label: "Palm Rules", icon: Hand },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function PanelShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut } = useAuth();
  const [open, setOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [showProfileMenu, setShowProfileMenu] = React.useState(false);
  const [collapsed, setCollapsed] = React.useState(false);
  const [hoveredNav, setHoveredNav] = React.useState<string | null>(null);

  React.useEffect(() => setOpen(false), [pathname]);

  // Load user's collapsed preference safely on mount
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem("astra_sidebar_collapsed");
      if (saved !== null) {
        setCollapsed(saved === "true");
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleCollapsed = () => {
    playNavFeedback();
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("astra_sidebar_collapsed", String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const currentDate =
    new Date().toLocaleDateString("en-IN", {
      timeZone: "Asia/Kolkata",
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }) + " (IST)";

  const renderNavGroup = (title: string, items: NavItem[], isMobile = false) => {
    const isIconOnly = collapsed && !isMobile;

    return (
      <div className="space-y-1">
        {isIconOnly ? (
          <div className="my-2.5 h-px w-6 mx-auto bg-stone-200/80 dark:bg-stone-800" />
        ) : (
          <p className="px-3 text-[10px] font-bold tracking-wider text-amber-800/70 dark:text-amber-400/70 uppercase">
            {title}
          </p>
        )}

        <div className={cn("space-y-1", isIconOnly && "flex flex-col items-center")}>
          {items.map((item) => {
            const isExactOnly =
              item.href === "/dashboard" ||
              item.href === "/me" ||
              item.href === "/courses" ||
              item.href === "/purohit-dashboard";

            const isActive = isExactOnly
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(item.href + "/");

            if (isIconOnly) {
              return (
                <div
                  key={item.label}
                  className="relative group flex justify-center py-0.5"
                  onMouseEnter={() => setHoveredNav(item.label)}
                  onMouseLeave={() => setHoveredNav(null)}
                >
                  <Link
                    href={item.href}
                    onClick={() => playNavFeedback()}
                    className={cn(
                      "flex size-11 items-center justify-center rounded-2xl transition-all duration-200 relative",
                      isActive
                        ? "bg-gradient-to-r from-[#d97b0b] via-[#f39419] to-[#ea580c] text-white shadow-[0_8px_20px_-4px_rgba(217,123,11,0.45)] font-bold scale-[1.02]"
                        : "text-stone-500 hover:bg-amber-500/10 dark:hover:bg-amber-500/15 hover:text-amber-900 dark:hover:text-amber-200 active:scale-95"
                    )}
                    aria-label={item.label}
                  >
                    <item.icon
                      className={cn(
                        "size-5 stroke-[2] transition-transform group-hover:scale-110",
                        isActive ? "text-white" : "text-stone-400 dark:text-stone-500"
                      )}
                    />
                    {isActive && (
                      <span className="absolute right-1 top-1 size-1.5 rounded-full bg-white shadow-sm" />
                    )}
                  </Link>

                  {/* Floating Ultra-Pro Glass Tooltip */}
                  {hoveredNav === item.label && (
                    <div className="absolute left-[54px] top-1/2 -translate-y-1/2 z-50 pointer-events-none whitespace-nowrap rounded-xl bg-[#1d1a1c] px-3 py-1.5 text-xs font-bold text-white shadow-[0_10px_25px_rgba(0,0,0,0.3)] border border-amber-500/30 animate-in fade-in zoom-in-95 duration-150 flex items-center gap-2">
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="size-1.5 rounded-full bg-amber-400" />
                      )}
                      <div className="absolute -left-1 top-1/2 -translate-y-1/2 size-2 rotate-45 bg-[#1d1a1c] border-l border-b border-amber-500/30" />
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => playNavFeedback()}
                className={cn(
                  "flex items-center gap-3.5 rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition-all duration-200 group",
                  isActive
                    ? "bg-gradient-to-r from-[#d97b0b] via-[#f39419] to-[#ea580c] text-white shadow-[0_8px_20px_-4px_rgba(217,123,11,0.45)] font-bold scale-[1.01]"
                    : "text-stone-600 dark:text-stone-300 hover:bg-amber-500/10 dark:hover:bg-amber-500/15 hover:text-amber-900 dark:hover:text-amber-200 active:scale-[0.98]"
                )}
              >
                <item.icon
                  className={cn(
                    "size-4.5 stroke-[2] transition-transform group-hover:scale-110",
                    isActive ? "text-white" : "text-stone-400 dark:text-stone-500"
                  )}
                />
                <span className="truncate">{item.label}</span>
                {isActive && (
                  <span className="ml-auto size-1.5 rounded-full bg-white shadow-sm" />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    );
  };

  const renderSidebarContent = (isMobile = false) => {
    const isIconOnly = collapsed && !isMobile;

    return (
      <div
        className={cn(
          "flex h-full flex-col justify-between transition-all duration-300",
          isIconOnly ? "p-3 py-5" : "p-5"
        )}
      >
        <div className="space-y-6">
          {/* Brand Header */}
          <div
            className={cn(
              "flex items-center justify-between pb-3 border-b border-stone-200/60 dark:border-stone-800/80 transition-all",
              isIconOnly && "justify-center"
            )}
          >
            {isIconOnly ? (
              <div
                className="relative group flex justify-center py-1"
                onMouseEnter={() => setHoveredNav("brand_logo")}
                onMouseLeave={() => setHoveredNav(null)}
              >
                <button
                  onClick={toggleCollapsed}
                  className="relative flex size-11 items-center justify-center rounded-2xl overflow-hidden shadow-[0_4px_16px_rgba(217,119,6,0.3)] hover:scale-105 active:scale-95 transition-all cursor-pointer ring-2 ring-transparent hover:ring-amber-300"
                  aria-label="Expand sidebar"
                  title="Click to expand sidebar"
                >
                  <Image
                    src="/logo.png"
                    alt="DivinLink"
                    width={44}
                    height={44}
                    className="size-full object-contain"
                    priority
                  />
                  <span className="absolute -top-0.5 -right-0.5 flex size-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
                  </span>
                </button>

                {hoveredNav === "brand_logo" && (
                  <div className="absolute left-[54px] top-1/2 -translate-y-1/2 z-50 pointer-events-none whitespace-nowrap rounded-xl bg-[#1d1a1c] px-3 py-1.5 text-xs font-bold text-white shadow-[0_10px_25px_rgba(0,0,0,0.3)] border border-amber-500/30 animate-in fade-in zoom-in-95 duration-150 flex items-center gap-1.5">
                    <span>DivinLink • Click to expand</span>
                    <div className="absolute -left-1 top-1/2 -translate-y-1/2 size-2 rotate-45 bg-[#1d1a1c] border-l border-b border-amber-500/30" />
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-between w-full">
                <button
                  onClick={!isMobile ? toggleCollapsed : undefined}
                  className={cn(
                    "group flex items-center gap-2.5 rounded-xl p-1 -m-1 text-left transition-all",
                    !isMobile && "hover:bg-amber-500/10 dark:hover:bg-amber-500/15 cursor-pointer"
                  )}
                  title={!isMobile ? "Click to collapse sidebar" : undefined}
                >
                  <div className="relative flex size-9 shrink-0 items-center justify-center rounded-xl overflow-hidden shadow-[0_4px_16px_rgba(217,119,6,0.3)] group-hover:scale-105 transition-transform">
                    <Image
                      src="/logo.png"
                      alt="DivinLink"
                      width={36}
                      height={36}
                      className="size-full object-contain"
                      priority
                    />
                    <span className="absolute -top-0.5 -right-0.5 flex size-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-brand-script text-[28px] font-normal tracking-[0.01em] text-stone-900 dark:text-stone-100 leading-none pt-0.5">
                      DivinLink
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 leading-tight">
                      {user?.role === "astrologer" ? "Astrologer Sanctuary" : user?.role === "purohit" ? "Purohit Sanctuary" : "Super Admin"}
                    </span>
                  </div>
                </button>

                {!isMobile ? (
                  <button
                    onClick={toggleCollapsed}
                    className="flex size-7 items-center justify-center rounded-lg text-stone-400 hover:text-[#d97b0b] hover:bg-amber-500/10 dark:hover:bg-amber-500/15 transition-colors cursor-pointer"
                    aria-label="Collapse sidebar"
                    title="Collapse sidebar to icon-only"
                  >
                    <PanelLeftClose className="size-4 stroke-[2.2]" />
                  </button>
                ) : (
                  <button
                    onClick={() => setOpen(false)}
                    className="rounded-lg p-1 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
                    aria-label="Close sidebar"
                  >
                    <X className="size-5" />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Navigation Sections */}
          {user?.role === "purohit" ? (
            renderNavGroup("PUROHIT ALTAR PORTAL", PUROHIT_NAV, isMobile)
          ) : user?.role === "astrologer" ? (
            renderNavGroup("ASTROLOGER PORTAL", ASTROLOGER_NAV, isMobile)
          ) : (
            <>
              {/* Section 1: MENU */}
              {renderNavGroup("MENU", ADMIN_MENU_NAV, isMobile)}

              {/* Section 2: ASTRO STORE */}
              {renderNavGroup("ASTRO STORE", ADMIN_STORE_NAV, isMobile)}

              {/* Section 3: GURUKUL LMS */}
              {renderNavGroup("GURUKUL LMS", ADMIN_GURUKUL_NAV, isMobile)}

              {/* Section 4: FINANCIAL */}
              {renderNavGroup("FINANCIAL", ADMIN_FINANCIAL_NAV, isMobile)}

              {/* Section 5: TOOLS & SYSTEM */}
              {renderNavGroup("TOOLS & SYSTEM", ADMIN_TOOLS_NAV, isMobile)}
            </>
          )}
        </div>

        {/* Bottom Cluster Card */}
        <div className="mt-auto pt-4 shrink-0">
          {isIconOnly ? (
            <div
              className="relative group flex justify-center py-1"
              onMouseEnter={() => setHoveredNav("cluster_status")}
              onMouseLeave={() => setHoveredNav(null)}
            >
              {user?.role === "astrologer" ? (
                <div
                  className="relative flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2a1d24] via-[#1d1a1c] to-[#25171e] dark:from-[#1d1a1c] dark:via-[#261d22] dark:to-[#1d1a1c] text-white shadow-md border border-amber-500/25"
                  aria-label="Live Cluster"
                >
                  <Sparkles className="size-5 text-amber-400" />
                  <span className="absolute -top-0.5 -right-0.5 flex size-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
                  </span>
                </div>
              ) : (
                <Link
                  href="/astrologers/new"
                  onClick={() => playNavFeedback()}
                  className="relative flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2a1d24] via-[#1d1a1c] to-[#25171e] dark:from-[#1d1a1c] dark:via-[#261d22] dark:to-[#1d1a1c] text-white shadow-md border border-amber-500/25 transition-all hover:scale-105 active:scale-95"
                  aria-label="Add Astrologer"
                >
                  <Sparkles className="size-5 text-amber-400" />
                  <span className="absolute -top-0.5 -right-0.5 flex size-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
                  </span>
                </Link>
              )}

              {hoveredNav === "cluster_status" && (
                <div className="absolute left-[54px] top-1/2 -translate-y-1/2 z-50 pointer-events-none whitespace-nowrap rounded-xl bg-[#1d1a1c] px-3 py-2 text-xs text-white shadow-[0_10px_25px_rgba(0,0,0,0.3)] border border-amber-500/30 animate-in fade-in zoom-in-95 duration-150 flex flex-col gap-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    <span className="font-bold text-white">DivinLink Sanctuary v2.4</span>
                  </div>
                  {user?.role !== "astrologer" && (
                    <span className="text-[10px] text-amber-400 font-medium">+ Add Astrologer</span>
                  )}
                  <div className="absolute -left-1 top-1/2 -translate-y-1/2 size-2 rotate-45 bg-[#1d1a1c] border-l border-b border-amber-500/30" />
                </div>
              )}
            </div>
          ) : (
            <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#2a1d24] via-[#1d1a1c] to-[#25171e] dark:from-[#1d1a1c] dark:via-[#261d22] dark:to-[#1d1a1c] p-4 text-white shadow-lg border border-amber-500/25">
              <div className="absolute -top-8 -right-8 size-20 rounded-full bg-amber-500/15 blur-xl pointer-events-none" />
              <div className="relative z-10 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                      Live Sanctuary
                    </span>
                  </div>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-amber-200">
                    v2.4
                  </span>
                </div>

                <div>
                  <h4 className="font-display text-xs font-bold text-white leading-tight">
                    DivinLink Sacred Core
                  </h4>
                  <p className="mt-0.5 text-[10px] font-medium leading-relaxed text-stone-300">
                    Voice, chat & astrology consultation engine connected
                  </p>
                </div>

                {user?.role !== "astrologer" && (
                  <Link href="/astrologers/new" onClick={() => playNavFeedback()} className="block pt-1">
                    <button className="w-full rounded-xl bg-gradient-to-r from-[#d97b0b] to-[#f39419] py-2 text-[11px] font-bold text-white shadow-md transition-all duration-200 hover:from-[#b0610c] hover:to-[#d97b0b] active:scale-95 cursor-pointer">
                      + Add Astrologer
                    </button>
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-dvh bg-[#fdf0e7] dark:bg-[#141113] p-3 sm:p-5 lg:p-7 font-sans text-stone-800 dark:text-stone-100 antialiased selection:bg-amber-400 selection:text-stone-950 relative">
      {/* Sacred ambient aura glow */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-200/25 via-orange-100/10 to-transparent dark:from-amber-900/10 dark:via-transparent dark:to-transparent z-0" />

      <div className="flex min-h-[calc(100vh-2.5rem)] gap-6 relative z-10">
        {/* Desktop Sidebar */}
        <aside
          className={cn(
            "hidden shrink-0 rounded-[28px] bg-white/95 dark:bg-[#1d1a1c]/95 shadow-[0_10px_35px_rgba(110,60,50,0.06)] dark:shadow-[0_10px_35px_rgba(0,0,0,0.5)] border border-amber-900/8 dark:border-amber-500/15 backdrop-blur-md lg:block transition-[width] duration-300 ease-in-out relative z-30",
            collapsed ? "w-[84px]" : "w-[260px]"
          )}
        >
          <div className="sticky top-7 h-[calc(100vh-3.5rem)] overflow-y-auto overflow-x-hidden no-scrollbar">
            {renderSidebarContent(false)}
          </div>
        </aside>

        {/* Mobile Sidebar Drawer */}
        {open && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              className="absolute inset-0 bg-stone-900/50 backdrop-blur-sm"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            />
            <aside className="absolute inset-y-0 left-0 w-[270px] bg-white dark:bg-[#1d1a1c] shadow-2xl border-r border-amber-900/8 dark:border-amber-500/15">
              {renderSidebarContent(true)}
            </aside>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top Floating Header */}
          <header className="mb-6 flex flex-wrap items-center justify-between gap-4 pt-1">
            {/* Left Header */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setOpen(true)}
                className="lg:hidden flex size-10 items-center justify-center rounded-full bg-white dark:bg-[#1d1a1c] shadow-sm border border-stone-200/80 dark:border-stone-800 text-stone-700 dark:text-stone-300"
                aria-label="Open sidebar"
              >
                <Menu className="size-5" />
              </button>

              <div>
                <h1 className="font-display text-2xl sm:text-[26px] font-black tracking-tight text-stone-900 dark:text-stone-100 leading-tight">
                  {pathname === "/dashboard"
                    ? "Platform Overview"
                    : pathname === "/purohit-dashboard"
                    ? "Purohit Altar & Schedule"
                    : pathname === "/purohit-dashboard/pujas"
                    ? "Sacred Puja Catalog"
                    : pathname === "/purohit-dashboard/availability"
                    ? "Auspicious Slots & Schedule"
                    : pathname === "/purohit-dashboard/bookings"
                    ? "Live Puja Bookings"
                    : pathname === "/purohits"
                    ? "Purohits & Vedic Pandits Hub"
                    : pathname === "/purohits/new"
                    ? "Onboard Vedic Purohit"
                    : pathname === "/me"
                    ? "My Astrologer Profile"
                    : pathname === "/me/password"
                    ? "Security & Password"
                    : pathname === "/appointments"
                    ? "Appointments & Sessions"
                    : pathname === "/earnings"
                    ? "Earnings & Payouts"
                    : pathname === "/astrologers"
                    ? "Certified Specialists"
                    : pathname.slice(1).replace("/", " - ").toUpperCase()}
                </h1>
                <p className="mt-0.5 text-xs font-semibold text-stone-500 dark:text-stone-400">
                  {currentDate}
                </p>
              </div>
            </div>

            {/* Right Header: Theme Toggle, Search Circle, Bell Circle, User Pill */}
            <div className="flex items-center gap-3">
              {/* Day / Night Theme Toggle */}
              <ThemeToggle />

              {/* Search Circular Button */}
              <div className="relative">
                <button
                  onClick={() => {
                    playNavFeedback();
                    setSearchOpen(!searchOpen);
                  }}
                  aria-label="Search"
                  className="flex size-11 items-center justify-center rounded-full bg-white dark:bg-[#1d1a1c] shadow-[0_4px_16px_rgba(110,60,50,0.05)] border border-stone-200/80 dark:border-stone-800 text-stone-700 dark:text-stone-300 transition-all hover:bg-amber-50/50 dark:hover:bg-stone-800 hover:border-amber-400 hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <Search className="size-4.5 text-stone-600 dark:text-stone-400" />
                </button>

                {searchOpen && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const input = e.currentTarget.querySelector("input");
                      const q = input?.value.trim() || "";
                      setSearchOpen(false);
                      router.push(q ? `/astrologers?search=${encodeURIComponent(q)}` : "/astrologers");
                    }}
                    className="absolute right-0 top-13 z-50 w-72 rounded-2xl bg-white dark:bg-[#1d1a1c] p-3 shadow-2xl border border-stone-200/80 dark:border-stone-800 animate-in fade-in zoom-in-95"
                  >
                    <input
                      type="text"
                      placeholder="Search astrologers by name and press Enter..."
                      autoFocus
                      className="w-full rounded-xl bg-stone-50 dark:bg-stone-800/80 px-3.5 py-2 text-xs font-medium text-stone-800 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#f39419]"
                    />
                  </form>
                )}
              </div>

              {/* User Profile Pill */}
              <div className="relative">
                <button
                  onClick={() => {
                    playNavFeedback();
                    setShowProfileMenu(!showProfileMenu);
                  }}
                  className="flex items-center gap-3 rounded-full bg-white dark:bg-[#1d1a1c] py-1.5 pl-1.5 pr-4 shadow-[0_4px_16px_rgba(110,60,50,0.05)] border border-stone-200/80 dark:border-stone-800 hover:border-amber-400 transition-all cursor-pointer"
                >
                  <Avatar
                    src={user?.avatar_url}
                    name={
                      user?.full_name ||
                      (user?.role === "astrologer"
                        ? "Astrologer"
                        : user?.role === "purohit"
                          ? "Vedic Purohit"
                          : user?.role === "super_admin"
                            ? "Super Admin"
                            : "Admin")
                    }
                    size="sm"
                    className="size-8 rounded-full object-cover"
                  />
                  <div className="text-left">
                    <p className="text-xs font-extrabold text-stone-900 dark:text-stone-100 leading-none">
                      {user?.full_name ||
                        (user?.role === "astrologer"
                          ? "Astrologer"
                          : user?.role === "purohit"
                            ? "Vedic Purohit"
                            : user?.role === "super_admin"
                              ? "Super Admin"
                              : "Admin")}
                    </p>
                    <p className="mt-0.5 text-[10px] font-semibold text-stone-400 dark:text-stone-500 leading-none">
                      {user?.role === "astrologer"
                        ? "Astrologer"
                        : user?.role === "purohit"
                          ? "Vedic Purohit"
                          : user?.role === "super_admin"
                            ? "Super Admin"
                            : "Admin"}
                    </p>
                  </div>
                </button>

                {showProfileMenu && (
                  <div className="absolute right-0 top-13 z-50 w-52 rounded-2xl bg-white dark:bg-[#1d1a1c] p-2 shadow-2xl border border-stone-200/80 dark:border-stone-800 animate-in fade-in zoom-in-95">
                    <div className="px-3 py-2 border-b border-stone-100 dark:border-stone-800">
                      <p className="text-xs font-bold text-stone-900 dark:text-stone-100 truncate">
                        {user?.full_name ||
                          (user?.role === "purohit"
                            ? "Vedic Purohit"
                            : user?.role === "super_admin"
                              ? "Super Admin"
                              : "Admin")}
                      </p>
                      <p className="text-[10px] text-stone-400 truncate">
                        {user?.email || ""}
                      </p>
                    </div>

                    <Link
                      href={homeRouteForRole(user?.role)}
                      onClick={() => setShowProfileMenu(false)}
                      className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-stone-700 dark:text-stone-300 hover:bg-amber-500/10 dark:hover:bg-amber-500/15 transition-colors"
                    >
                      <UserRound className="size-3.5 text-amber-600" />
                      {user?.role === "purohit"
                        ? "Purohit Dashboard"
                        : user?.role === "astrologer"
                          ? "My Profile"
                          : "Dashboard"}
                    </Link>

                    <Link
                      href="/me/passkeys"
                      onClick={() => setShowProfileMenu(false)}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:bg-amber-500/10 dark:hover:bg-amber-500/15 transition-colors"
                    >
                      <Fingerprint className="size-3.5 text-amber-600" />
                      Passkeys & Biometrics
                    </Link>

                    <button
                      onClick={() => {
                        playNavFeedback();
                        signOut();
                      }}
                      className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer border-t border-stone-100 dark:border-stone-800 pt-2"
                    >
                      <LogOut className="size-3.5" />
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* Children Dashboard Content */}
          <main className="flex-1 pb-6">{children}</main>

          {/* Footer credit */}
          <footer className="mt-auto flex justify-center py-4">
            <UlmindCredit />
          </footer>

          <IncomingCallWatcher />
          <IncomingPujaWatcher />
          <AppointmentReminder />
        </div>
      </div>
    </div>
  );
}

export function PanelHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900">
          {title}
        </h2>
        {description && (
          <p className="mt-0.5 text-xs font-medium text-slate-400">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

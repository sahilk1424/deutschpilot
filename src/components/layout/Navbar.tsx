"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  Moon,
  Search,
  Sun,
  Volume2,
  VolumeX,
  X,
  LogOut,
  User as UserIcon,
  Globe,
} from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import {
  useAuth,
  useCommandPalette,
  useLocale,
  useSound,
  useTheme,
} from "@/components/providers/AppProviders";
import { UI_STRINGS } from "@/data/i18n";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const { locale, setLocale } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const { user, profile, signOut } = useAuth();
  const { soundEnabled, toggleSound } = useSound();
  const { setCommandOpen } = useCommandPalette();
  const t = UI_STRINGS[locale].nav;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const examLinks = [
    { label: "GOETHE", href: "/goethe", desc: "A1–C1 Modular Prep" },
    { label: "TELC", href: "/telc", desc: "A1–C1 & Hochschule" },
    { label: "ÖSD", href: "/osd", desc: "A1–B1 DACH Exams" },
    { label: "DTZ", href: "/dtz", desc: "Scaled A2–B1 Integration" },
    { label: "TestDaF", href: "/testdaf", desc: "Paper & Digital B2–C1" },
  ];

  const toolsLinks = [
    { label: t.vocabulary, href: "/vocabulary" },
    { label: t.notebook, href: "/notebook" },
    { label: t.levelTest, href: "/german-level-test" },
    { label: "Einbürgerungstest (LiD)", href: "/einbuergerungstest" },
    { label: "Study Plan & Roadmap", href: "/study-plan" },
    { label: t.liveTeacher, href: "/live-teacher" },
    { label: t.community, href: "/community" },
  ];

  const moreLinks = [
    { label: t.grammar, href: "/grammar" },
    { label: t.blog, href: "/blog" },
    { label: "Content Studio", href: "/admin" },
    { label: t.mobileApps, href: "/mobile-apps" },
    { label: t.onlineClass, href: "/online-class" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-emerald-500/15 bg-white/90 dark:bg-[#060913]/85 backdrop-blur-xl">
      <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        <Logo />

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-slate-800 dark:text-slate-200">
          <Link
            href="/"
            className={cn(
              "px-3 py-2 rounded-full hover:bg-emerald-500/10 transition-colors",
              pathname === "/" && "text-emerald-700 dark:text-emerald-400 font-semibold bg-emerald-500/10"
            )}
          >
            {t.home}
          </Link>
          <Link
            href="/mock-test"
            className={cn(
              "px-3 py-2 rounded-full hover:bg-emerald-500/10 transition-colors",
              pathname.startsWith("/mock-test") && "text-emerald-700 dark:text-emerald-400 font-semibold bg-emerald-500/10"
            )}
          >
            {t.mockTests}
          </Link>

          {/* Exam Prep Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("exams")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((d) => (d === "exams" ? null : "exams"))
              }
              className="inline-flex items-center gap-1 px-3 py-2 rounded-full hover:bg-emerald-500/10 transition-colors"
            >
              <span>{t.examPrep}</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {openDropdown === "exams" && (
              <div className="absolute left-0 top-full pt-1 w-64">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] shadow-2xl p-2">
                  {examLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-emerald-500/10 transition-colors"
                    >
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {item.label}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {item.desc}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/contact"
            className={cn(
              "px-3 py-2 rounded-full hover:bg-emerald-500/10 transition-colors",
              pathname === "/contact" && "text-emerald-700 dark:text-emerald-400 font-semibold bg-emerald-500/10"
            )}
          >
            {t.contact}
          </Link>
          <Link
            href="/dashboard"
            className={cn(
              "px-3 py-2 rounded-full hover:bg-emerald-500/10 transition-colors",
              pathname === "/dashboard" && "text-emerald-700 dark:text-emerald-400 font-semibold bg-emerald-500/10"
            )}
          >
            {t.dashboard}
          </Link>

          {/* Tools Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("tools")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((d) => (d === "tools" ? null : "tools"))
              }
              className="inline-flex items-center gap-1 px-3 py-2 rounded-full hover:bg-emerald-500/10 transition-colors"
            >
              <span>{t.tools}</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {openDropdown === "tools" && (
              <div className="absolute left-0 top-full pt-1 w-56">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] shadow-2xl p-2">
                  {toolsLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-3 py-2 rounded-xl hover:bg-emerald-500/10 text-slate-800 dark:text-slate-100 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* More Dropdown (No Videos) */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("more")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((d) => (d === "more" ? null : "more"))
              }
              className="inline-flex items-center gap-1 px-3 py-2 rounded-full hover:bg-emerald-500/10 transition-colors"
            >
              <span>{t.more}</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {openDropdown === "more" && (
              <div className="absolute left-0 top-full pt-1 w-52">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] shadow-2xl p-2">
                  {moreLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-3 py-2 rounded-xl hover:bg-emerald-500/10 text-slate-800 dark:text-slate-100 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            aria-label="Quick search"
            className="hidden xl:inline-flex items-center gap-2 rounded-full border border-slate-300/80 dark:border-slate-700 bg-slate-100/90 dark:bg-[#0D1322] px-3 h-9 text-xs text-slate-700 dark:text-slate-300 hover:border-emerald-500/60 transition-colors"
          >
            <Search className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Search</span>
            <kbd className="rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:text-slate-300">
              Ctrl+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? "Mute UI sounds" : "Enable UI sounds"}
            title={soundEnabled ? "Mute UI sounds" : "Enable UI sounds"}
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/80 dark:border-slate-700 bg-slate-100/90 dark:bg-[#0D1322] text-slate-700 dark:text-slate-200 hover:border-emerald-500/60 transition-colors"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <VolumeX className="h-4 w-4 text-slate-400" />
            )}
          </button>
          <div
            role="radiogroup"
            aria-label="UI language"
            className="inline-flex items-center rounded-full border border-slate-300/80 dark:border-slate-700 bg-slate-100/90 dark:bg-[#0D1322] p-0.5 text-xs font-mono font-bold"
          >
            <Globe className="h-3.5 w-3.5 ml-2 mr-1 text-slate-500 hidden sm:block" />
            <button
              type="button"
              role="radio"
              aria-checked={locale === "en"}
              onClick={() => setLocale("en")}
              className={cn(
                "px-2 sm:px-2.5 py-1 rounded-full transition-colors",
                locale === "en"
                  ? "bg-emerald-500 text-slate-950 shadow-sm"
                  : "text-slate-700 dark:text-slate-400"
              )}
            >
              EN
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={locale === "de"}
              onClick={() => setLocale("de")}
              className={cn(
                "px-2 sm:px-2.5 py-1 rounded-full transition-colors",
                locale === "de"
                  ? "bg-emerald-500 text-slate-950 shadow-sm"
                  : "text-slate-700 dark:text-slate-400"
              )}
            >
              DE
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-slate-300/80 dark:border-slate-700 bg-slate-100/90 dark:bg-[#0D1322] text-slate-700 dark:text-slate-200 hover:border-emerald-500/60 transition-colors"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" />
            )}
          </button>

          {user ? (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 px-4 h-9 text-xs font-bold shadow-sm hover:opacity-95 transition-opacity"
              >
                <UserIcon className="h-3.5 w-3.5" />
                <span>{profile?.full_name?.split(" ")[0] || t.dashboard}</span>
              </Link>
              <button
                type="button"
                onClick={signOut}
                title={t.signOut}
                aria-label={t.signOut}
                className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-slate-300/80 dark:border-slate-700 bg-slate-100/90 dark:bg-[#0D1322] text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Link
              href="/auth/signin"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 px-5 h-9 text-xs font-bold shadow-[0_10px_28px_-10px_rgba(16,185,129,0.85)] hover:opacity-95 transition-opacity"
            >
              {t.signIn}
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            className="lg:hidden h-9 w-9 shrink-0 inline-flex items-center justify-center rounded-full border border-slate-300/80 dark:border-slate-700 bg-slate-100/90 dark:bg-[#0D1322] text-slate-700 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060913] px-4 py-4 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setCommandOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1322] px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              <Search className="h-3.5 w-3.5 text-emerald-500" />
              <span>Quick Search</span>
            </button>
            <button
              type="button"
              onClick={toggleSound}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1322] px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Sounds: ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-slate-400" />
                  <span>Sounds: OFF</span>
                </>
              )}
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm font-medium">
            <Link href="/" onClick={() => setMobileOpen(false)} className="p-2 rounded-xl hover:bg-emerald-500/10">
              {t.home}
            </Link>
            <Link href="/mock-test" onClick={() => setMobileOpen(false)} className="p-2 rounded-xl hover:bg-emerald-500/10">
              {t.mockTests}
            </Link>
            <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="p-2 rounded-xl hover:bg-emerald-500/10">
              {t.dashboard}
            </Link>
          </div>
          <div>
            <p className="text-xs font-bold uppercase text-slate-400 px-2 mb-1">{t.examPrep}</p>
            <div className="grid grid-cols-3 gap-2 text-sm">
              {examLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-[#0D1322] text-center font-semibold"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase text-slate-400 px-2 mb-1">{t.tools} & {t.more}</p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {[...toolsLinks, ...moreLinks].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-xl hover:bg-emerald-500/10"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
            {user ? (
              <button
                type="button"
                onClick={() => {
                  signOut();
                  setMobileOpen(false);
                }}
                className="w-full rounded-full border border-slate-300 dark:border-slate-700 py-2 text-sm font-semibold"
              >
                {t.signOut}
              </button>
            ) : (
              <Link
                href="/auth/signin"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 py-2.5 text-sm font-bold"
              >
                {t.signIn}
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

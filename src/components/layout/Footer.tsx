"use client";

import { useState } from "react";
import Link from "next/link";
import { Flag, MessageSquareHeart } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { ReportIssueModal } from "@/components/layout/ReportIssueModal";
import { useLocale } from "@/components/providers/AppProviders";
import { UI_STRINGS } from "@/data/i18n";

export function Footer() {
  const [reportOpen, setReportOpen] = useState(false);
  const { locale } = useLocale();
  const t = UI_STRINGS[locale].footer;

  return (
    <footer className="mt-20 border-t border-slate-200/80 dark:border-emerald-500/15 bg-[#faf8f4]/90 dark:bg-[#060913]/90 backdrop-blur-xl">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-14 pb-24 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Logo />
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              {t.tagline}
            </p>
            <div className="flex flex-wrap gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="rounded-full border border-slate-200 dark:border-slate-800 px-3 py-1 font-semibold text-slate-700 dark:text-slate-200">
                Created by Sahil
              </span>
              <a
                href="mailto:practicegerman24@gmail.com"
                className="rounded-full border border-slate-200 dark:border-slate-800 px-3 py-1 hover:border-emerald-500 dark:hover:border-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
              >
                practicegerman24@gmail.com
              </a>
            </div>
          </div>

          {/* Column 1: Quick Links & Tools (No Videos) */}
          <div className="space-y-6 text-sm">
            <div>
              <h3 className="font-display font-bold text-slate-900 dark:text-slate-100 mb-3">
                Quick Links
              </h3>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li><Link href="/" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Home</Link></li>
                <li><Link href="/contact" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Contact Us</Link></li>
                <li><Link href="/blog" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Blog & Guides</Link></li>
                <li><Link href="/dashboard" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-display font-bold text-slate-900 dark:text-slate-100 mb-3">
                German Learning Tools
              </h3>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li><Link href="/vocabulary" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Vocabulary</Link></li>
                <li><Link href="/grammar" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">German Grammar</Link></li>
                <li><Link href="/german-level-test" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Free German Level Test</Link></li>
                <li><Link href="/einbuergerungstest" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Einbürgerungstest (LiD)</Link></li>
                <li><Link href="/study-plan" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Study Plan & Roadmap</Link></li>
                <li><Link href="/live-teacher" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Live AI Teacher</Link></li>
                <li><Link href="/admin" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Content Studio</Link></li>
                <li><Link href="/mobile-apps" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Mobile Apps</Link></li>
                <li><Link href="/online-class" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Online Class</Link></li>
              </ul>
            </div>
          </div>

          {/* Column 2: Goethe */}
          <div className="space-y-6 text-sm">
            <div>
              <h3 className="font-display font-bold text-slate-900 dark:text-slate-100 mb-3">
                Goethe Exams
              </h3>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                {["a1", "a2", "b1", "b2", "c1"].map((lvl) => (
                  <li key={lvl}>
                    <Link href={`/goethe/${lvl}`} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                      Goethe {lvl.toUpperCase()}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display font-bold text-slate-900 dark:text-slate-100 mb-3">
                Goethe Vocabulary
              </h3>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                {["a1", "a2", "b1", "b2", "c1"].map((lvl) => (
                  <li key={lvl}>
                    <Link href={`/vocabulary/exams/goethe/${lvl}`} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                      Goethe {lvl.toUpperCase()} Words
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: TELC */}
          <div className="space-y-6 text-sm">
            <div>
              <h3 className="font-display font-bold text-slate-900 dark:text-slate-100 mb-3">
                TELC Exams
              </h3>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                {["a1", "a2", "b1", "b2", "c1"].map((lvl) => (
                  <li key={lvl}>
                    <Link href={`/telc/${lvl}`} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                      TELC {lvl.toUpperCase()}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display font-bold text-slate-900 dark:text-slate-100 mb-3">
                TELC Vocabulary
              </h3>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                {["a1", "a2", "b1", "b2", "c1"].map((lvl) => (
                  <li key={lvl}>
                    <Link href={`/vocabulary/exams/telc/${lvl}`} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                      TELC {lvl.toUpperCase()} Words
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: TestDaF, ÖSD & DTZ */}
          <div className="space-y-6 text-sm">
            <div>
              <h3 className="font-display font-bold text-slate-900 dark:text-slate-100 mb-3">
                TestDaF & ÖSD
              </h3>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li><Link href="/testdaf/paper/lesen" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">TestDaF Paper Lesen</Link></li>
                <li><Link href="/testdaf/paper/hoeren" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">TestDaF Paper Hören</Link></li>
                <li><Link href="/testdaf/paper/schreiben" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">TestDaF Paper Schreiben</Link></li>
                <li><Link href="/testdaf/paper/sprechen" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">TestDaF Paper Sprechen</Link></li>
                <li><Link href="/osd/a1" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">ÖSD A1</Link></li>
                <li><Link href="/osd/a2" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">ÖSD A2</Link></li>
                <li><Link href="/osd/b1" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">ÖSD B1</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-display font-bold text-slate-900 dark:text-slate-100 mb-3">
                DTZ A2–B1
              </h3>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li><Link href="/dtz/lesen" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">DTZ Lesen</Link></li>
                <li><Link href="/dtz/hoeren" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">DTZ Hören</Link></li>
                <li><Link href="/dtz/schreiben" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">DTZ Schreiben</Link></li>
                <li><Link href="/dtz/sprechen" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">DTZ Sprechen</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Feedback Bar */}
        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="space-y-1">
            <p className="font-medium text-slate-700 dark:text-slate-300">
              © {new Date().getFullYear()} Learn German with AI · Created by Sahil. All rights reserved.
            </p>
            <p>{t.disclaimer}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setReportOpen(true)}
              className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors"
            >
              <Flag className="h-3.5 w-3.5" />
              <span>{t.reportIssue}</span>
            </button>
            <Link
              href="/feedback"
              className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors"
            >
              <MessageSquareHeart className="h-3.5 w-3.5" />
              <span>{t.shareFeedback}</span>
            </Link>
            <Link href="/impressum" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">{t.impressum}</Link>
            <Link href="/privacy" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">{t.privacy}</Link>
            <Link href="/terms" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">{t.terms}</Link>
          </div>
        </div>
      </div>

      <ReportIssueModal open={reportOpen} onClose={() => setReportOpen(false)} />
    </footer>
  );
}

import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";
import { PromoBanner } from "@/components/layout/PromoBanner";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FrauWeberDrawer } from "@/components/layout/FrauWeberDrawer";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { CinematicBackdrop } from "@/components/motion/CinematicBackdrop";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  title: "Learn German with AI — 100% Free German Exam Flight Deck (Goethe, TELC, ÖSD, DTZ, TestDaF)",
  description:
    "100% free German exam mastery platform for Goethe, TELC, ÖSD, DTZ, and TestDaF (A1–C1) with timed mock exams, AI writing evaluation, interactive vocabulary & grammar, and Frau Weber.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${dmSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col relative overflow-x-hidden">
        <AppProviders>
          <ScrollProgressBar />
          <CinematicBackdrop />
          <PromoBanner />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FrauWeberDrawer />
          <CommandPalette />
        </AppProviders>
      </body>
    </html>
  );
}

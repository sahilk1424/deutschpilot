"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import type { Locale } from "@/data/i18n";

export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  preferred_locale: Locale;
  target_provider: string;
  target_level: string;
  daily_vocab_goal: number;
  plan_tier: string;
  ai_credits_remaining: number;
  daily_chat_used: number;
  live_speaking_seconds_used: number;
  newsletter_opt_in: boolean;
}

interface ThemeContextValue {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

interface LocaleContextValue {
  locale: Locale;
  setLocale: (loc: Locale) => void;
}

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  refreshProfile: () => Promise<void>;
  signOut: () => Promise<void>;
}

interface ChatDrawerContextValue {
  isOpen: boolean;
  initialPrompt: string;
  contextLabel: string;
  openChat: (prompt?: string, contextLabel?: string) => void;
  closeChat: () => void;
}

interface SoundContextValue {
  soundEnabled: boolean;
  toggleSound: () => void;
}

interface CommandPaletteContextValue {
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  toggleTheme: () => {},
});

const LocaleContext = createContext<LocaleContextValue>({
  locale: "en",
  setLocale: () => {},
});

const AuthContext = createContext<AuthContextValue>({
  user: null,
  profile: null,
  loading: true,
  refreshProfile: async () => {},
  signOut: async () => {},
});

const ChatDrawerContext = createContext<ChatDrawerContextValue>({
  isOpen: false,
  initialPrompt: "",
  contextLabel: "",
  openChat: () => {},
  closeChat: () => {},
});

const SoundContext = createContext<SoundContextValue>({
  soundEnabled: true,
  toggleSound: () => {},
});

const CommandPaletteContext = createContext<CommandPaletteContextValue>({
  commandOpen: false,
  setCommandOpen: () => {},
});

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [locale, setLocaleState] = useState<Locale>("en");
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const [chatOpen, setChatOpen] = useState(false);
  const [initialPrompt, setInitialPrompt] = useState("");
  const [contextLabel, setContextLabel] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const savedSound = localStorage.getItem("pp_sound");
    if (savedSound === "off") setSoundEnabled(false);

    const savedTheme = localStorage.getItem("pp_theme_v2");
    if (savedTheme === "light") {
      setTheme("light");
      document.documentElement.classList.remove("dark");
    } else {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    }

    const savedLocale = localStorage.getItem("pp_locale");
    if (savedLocale === "de" || savedLocale === "en") {
      setLocaleState(savedLocale);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      localStorage.setItem("pp_theme_v2", next);
      if (next === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return next;
    });
  }, []);

  const loadProfile = useCallback(async (uid: string) => {
    const supabase = createClient();
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", uid)
      .single();
    if (data) {
      setProfile(data as UserProfile);
    }
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!user) return;
    await loadProfile(user.id);
  }, [user, loadProfile]);

  useEffect(() => {
    const supabase = createClient();
    let active = true;

    supabase.auth.getUser().then(({ data }) => {
      if (!active) return;
      const u = data.user ?? null;
      setUser(u);
      if (u) {
        loadProfile(u.id).finally(() => setLoading(false));
      } else {
        setLoading(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      if (nextUser) {
        loadProfile(nextUser.id);
      } else {
        setProfile(null);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [loadProfile]);

  const setLocale = useCallback(
    (loc: Locale) => {
      setLocaleState(loc);
      localStorage.setItem("pp_locale", loc);
      document.cookie = `pp_locale=${loc}; path=/; max-age=31536000`;
      if (user) {
        const supabase = createClient();
        supabase
          .from("profiles")
          .update({ preferred_locale: loc })
          .eq("id", user.id)
          .then(() => {});
      }
    },
    [user]
  );

  const signOut = useCallback(async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  }, []);

  const openChat = useCallback((prompt = "", label = "") => {
    setInitialPrompt(prompt);
    setContextLabel(label);
    setChatOpen(true);
  }, []);

  const closeChat = useCallback(() => {
    setChatOpen(false);
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      localStorage.setItem("pp_sound", next ? "on" : "off");
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <LocaleContext.Provider value={{ locale, setLocale }}>
        <AuthContext.Provider
          value={{ user, profile, loading, refreshProfile, signOut }}
        >
          <ChatDrawerContext.Provider
            value={{
              isOpen: chatOpen,
              initialPrompt,
              contextLabel,
              openChat,
              closeChat,
            }}
          >
            <SoundContext.Provider value={{ soundEnabled, toggleSound }}>
              <CommandPaletteContext.Provider
                value={{ commandOpen, setCommandOpen }}
              >
                {children}
              </CommandPaletteContext.Provider>
            </SoundContext.Provider>
          </ChatDrawerContext.Provider>
        </AuthContext.Provider>
      </LocaleContext.Provider>
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
export const useLocale = () => useContext(LocaleContext);
export const useAuth = () => useContext(AuthContext);
export const useChatDrawer = () => useContext(ChatDrawerContext);
export const useSound = () => useContext(SoundContext);
export const useCommandPalette = () => useContext(CommandPaletteContext);

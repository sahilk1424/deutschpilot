"use client";

import {
  createClient as createBaseClient,
  type SupabaseClient,
} from "@supabase/supabase-js";
import { createBrowserClient } from "@supabase/ssr";

let browserClient: SupabaseClient | null = null;

export function createClient(): SupabaseClient {
  if (browserClient) return browserClient;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    return createBaseClient(
      "https://placeholder.supabase.co",
      "sb_publishable_placeholder"
    );
  }

  browserClient = createBrowserClient(url, key);
  return browserClient;
}

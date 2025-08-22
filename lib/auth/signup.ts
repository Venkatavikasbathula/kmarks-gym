// lib/supabase.ts

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import "react-native-url-polyfill/auto"; // Needed for React Native

// ✅ Expo uses EXPO_PUBLIC_ prefix for env variables
const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  throw new Error(
    [
      "❌ Supabase credentials are missing.",
      "Fix: create a `.env` file in the project root with:",
      "",
      "EXPO_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co",
      "EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key",
      "",
      "Then restart `npx expo start`.",
    ].join("\n")
  );
}

// ✅ Supabase client
export const supabase: SupabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false, // React Native should NOT use this
  },
});

/* ---------- exported DB types (unchanged) ---------- */

export type Profile = {
  id: string;
  name: string;
  phone_number: string | null;
  created_at: string;
  updated_at: string;
};

export type Trainer = {
  id: string;
  name: string;
  contact: string;
  qualification: string;
  joining_date: string;
  created_at: string;
  updated_at: string;
};

export type Client = {
  id: string;
  name: string;
  mobile_number: string;
  height: number | null;
  weight: number | null;
  health_conditions: string | null;
  diet_type: string | null;
  lactose_tolerance: boolean;
  payment_mode: "online" | "offline";
  subscription_type: string;
  personal_trainer_id: string | null;
  subscription_start_date: string;
  subscription_end_date: string | null;
  status: "active" | "expired" | "inactive";
  created_at: string;
  updated_at: string;
  trainers?: Trainer;
};

export type Payment = {
  id: string;
  client_id: string;
  amount: number;
  payment_date: string;
  payment_status: "paid" | "pending" | "failed";
  payment_method: "online" | "offline" | "cash" | "card";
  subscription_type: string;
  created_at: string;
  clients?: Client;
};

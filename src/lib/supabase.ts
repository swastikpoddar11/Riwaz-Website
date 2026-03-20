import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";

// This is the public client for strictly frontend/read-only operations.
// RLS restricts mutation anyway.
export const supabasePublic = createClient(
  supabaseUrl,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder_anon_key"
);

// This is the admin client. NEVER EXPOSE THIS TO THE FRONTEND. 
// Use ONLY in Next.js Server Actions or Route Handlers!
export const supabaseServer = createClient(
  supabaseUrl,
  process.env.SUPABASE_SERVICE_ROLE_KEY || "placeholder_service_key",
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);

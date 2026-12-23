import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { authCookieOptions } from "@/lib/auth/session-persistence";
import { gigAccountsProject } from "@/lib/supabase/projects";

// The signed-in gig DRIVER (src/app/connect/). Separate from server.ts, whose accounts are the fleet
// dashboard's: each project keeps its own cookie (its name carries the project), so one never signs the
// other out. Always a browser-session cookie: this sign-in only serves to allow or end a connection.
export async function createGigClient() {
  const cookieStore = await cookies();
  const { url, key } = gigAccountsProject();
  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, authCookieOptions(options, false)),
          );
        } catch {
          // Called while rendering a page, where cookies can't be written.
        }
      },
    },
  });
}

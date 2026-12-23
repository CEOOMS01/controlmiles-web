import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { type NextRequest } from "next/server";
import { createGigClient } from "@/lib/supabase/gig-server";
import { REQUEST_COOKIE, connectQuery, parseConnectRequest } from "../request";

// Google sends the driver back here; then on to the request they came with.
export async function GET(request: NextRequest) {
  const cookieStore = await cookies();
  const pending = parseConnectRequest(new URLSearchParams(cookieStore.get(REQUEST_COOKIE)?.value ?? ""));
  cookieStore.delete({ name: REQUEST_COOKIE, path: "/connect" });

  const code = request.nextUrl.searchParams.get("code");
  let signedIn = false;
  if (code) {
    const supabase = await createGigClient();
    signedIn = !(await supabase.auth.exchangeCodeForSession(code)).error;
  }
  const query = new URLSearchParams(pending ? connectQuery(pending) : "");
  if (!signedIn) query.set("oauth_error", "1");
  const qs = query.toString();
  redirect(qs ? `/connect?${qs}` : "/connect");
}

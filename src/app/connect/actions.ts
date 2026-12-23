"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { AppError } from "@/lib/errors";
import { createGigClient } from "@/lib/supabase/gig-server";
import { REQUEST_COOKIE, connectQuery, parseConnectRequest, returnUrl } from "./request";

export type ConnectState = { error: string | null };

/** The page this form was on: the pending request, or the plain list of connections. */
function requestFrom(formData: FormData) {
  const request = parseConnectRequest(new URLSearchParams(String(formData.get("request") ?? "")));
  return { request, here: request ? `/connect?${connectQuery(request)}` : "/connect" };
}

export async function signInDriver(_prev: ConnectState, formData: FormData): Promise<ConnectState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password." };

  const supabase = await createGigClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: AppError.invalidCredentials.display() };
  redirect(requestFrom(formData).here);
}

export async function signInDriverWithGoogle(_prev: ConnectState, formData: FormData): Promise<ConnectState> {
  const { request } = requestFrom(formData);
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host");
  const protocol = headerList.get("x-forwarded-proto") ?? "https";
  const origin = host ? `${protocol}://${host}` : "https://controlmiles.com";

  const supabase = await createGigClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${origin}/connect/callback` },
  });
  if (error || !data.url) return { error: AppError.from(error ?? new Error("No OAuth URL returned")).display() };

  (await cookies()).set(REQUEST_COOKIE, request ? connectQuery(request) : "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/connect",
    maxAge: 900,
  });
  redirect(data.url);
}

export async function signOutDriver(formData: FormData): Promise<void> {
  const supabase = await createGigClient();
  await supabase.auth.signOut({ scope: "local" });
  redirect(requestFrom(formData).here);
}

export async function answerRequest(_prev: ConnectState, formData: FormData): Promise<ConnectState> {
  const { request } = requestFrom(formData);
  if (!request) return { error: "This connection request is not valid." };
  const supabase = await createGigClient();

  if (formData.get("answer") !== "allow") {
    // Only ever sent back to an address the app registered.
    const { data: app } = await supabase.rpc("connector_app_info", {
      p_client_id: request.clientId,
      p_redirect_uri: request.redirectUri,
    });
    if (!app) return { error: "This connection request is not valid." };
    redirect(returnUrl(request, { error: "access_denied" }));
  }

  const { data: code, error } = await supabase.rpc("connector_authorize", {
    p_client_id: request.clientId,
    p_redirect_uri: request.redirectUri,
    p_code_challenge: request.codeChallenge,
  });
  if (error || !code) return { error: AppError.from(error ?? new Error("No code")).display() };
  redirect(returnUrl(request, { code: String(code) }));
}

export async function disconnectApp(_prev: ConnectState, formData: FormData): Promise<ConnectState> {
  const supabase = await createGigClient();
  const { error } = await supabase.rpc("connector_disconnect", { p_grant: String(formData.get("grant") ?? "") });
  if (error) return { error: AppError.from(error).display() };
  redirect("/connect");
}

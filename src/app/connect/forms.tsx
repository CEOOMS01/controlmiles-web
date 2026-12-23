"use client";

import { useActionState } from "react";
import { PasswordInput } from "@/components/password-input";
import {
  answerRequest,
  disconnectApp,
  signInDriver,
  signInDriverWithGoogle,
  signOutDriver,
  type ConnectState,
} from "./actions";

const none: ConnectState = { error: null };
const BUTTON =
  "inline-flex w-full items-center justify-center gap-2.5 rounded-lg px-4 py-2.5 text-[15px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60";
const PRIMARY = `${BUTTON} bg-accent text-accent-foreground hover:opacity-90`;
const SECONDARY = `${BUTTON} border border-border-strong bg-surface hover:bg-background`;

function FormError({ text }: { text: string | null }) {
  return text ? (
    <p role="alert" className="text-sm text-danger">
      {text}
    </p>
  ) : null;
}

function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.57 2.68-3.88 2.68-6.62Z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.54-1.83.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.98v2.33A9 9 0 0 0 9 18Z" />
      <path fill="#FBBC05" d="M3.95 10.7A5.4 5.4 0 0 1 3.67 9c0-.59.1-1.17.28-1.7V4.97H.98A9 9 0 0 0 0 9c0 1.45.35 2.83.98 4.03l2.97-2.33Z" />
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.51.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .98 4.97l2.97 2.33C4.66 5.17 6.65 3.58 9 3.58Z" />
    </svg>
  );
}

export function SignInForms({ request, googleFailed }: { request: string; googleFailed: boolean }) {
  const [state, action, pending] = useActionState(signInDriver, none);
  const [google, googleAction, googlePending] = useActionState(signInDriverWithGoogle, none);
  return (
    <div className="space-y-5">
      <form action={googleAction} className="space-y-2">
        <input type="hidden" name="request" value={request} />
        <button type="submit" disabled={googlePending} className={SECONDARY}>
          <GoogleMark />
          {googlePending ? "Redirecting…" : "Continue with Google"}
        </button>
        <FormError
          text={google.error ?? (googleFailed ? "Couldn't sign in with Google. Try again, or sign in with email." : null)}
        />
      </form>
      <div className="flex items-center gap-3 text-sm text-muted">
        <span className="h-px flex-1 bg-border" />
        or
        <span className="h-px flex-1 bg-border" />
      </div>
      <form action={action} className="space-y-4">
        <input type="hidden" name="request" value={request} />
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
        </div>
        <div>
          <label htmlFor="password" className="mb-1.5 block text-sm font-medium">
            Password
          </label>
          <PasswordInput id="password" name="password" autoComplete="current-password" />
        </div>
        <FormError text={state.error} />
        <button type="submit" disabled={pending} className={PRIMARY}>
          {pending ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}

export function SignedInAs({ email, request }: { email: string; request: string }) {
  return (
    <form action={signOutDriver}>
      <input type="hidden" name="request" value={request} />
      <p className="text-sm text-muted">Signed in as</p>
      <p className="mt-1 text-[15px] font-semibold break-all">{email}</p>
      <button type="submit" className="mt-1 text-sm text-accent hover:underline">
        Use another account
      </button>
    </form>
  );
}

export function ConsentForm({ request }: { request: string }) {
  const [state, action, pending] = useActionState(answerRequest, none);
  return (
    <form action={action} className="mt-8 space-y-3">
      <input type="hidden" name="request" value={request} />
      <FormError text={state.error} />
      <button type="submit" name="answer" value="allow" disabled={pending} className={PRIMARY}>
        Allow
      </button>
      <button type="submit" name="answer" value="cancel" disabled={pending} className={SECONDARY}>
        Cancel
      </button>
    </form>
  );
}

/** Back to the app that asked, without signing in. */
export function CancelButton({ request }: { request: string }) {
  const [state, action, pending] = useActionState(answerRequest, none);
  return (
    <form action={action} className="mt-3 space-y-2">
      <input type="hidden" name="request" value={request} />
      <button type="submit" name="answer" value="cancel" disabled={pending} className={SECONDARY}>
        Cancel
      </button>
      <FormError text={state.error} />
    </form>
  );
}

export function DisconnectButton({ grant }: { grant: string }) {
  const [state, action, pending] = useActionState(disconnectApp, none);
  return (
    <form action={action}>
      <input type="hidden" name="grant" value={grant} />
      <button type="submit" disabled={pending} className="text-sm text-accent hover:underline disabled:opacity-60">
        Disconnect
      </button>
      <FormError text={state.error} />
    </form>
  );
}

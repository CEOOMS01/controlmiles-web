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
const PRIMARY =
  "w-full rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition hover:opacity-90 disabled:opacity-60";
const SECONDARY =
  "w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-semibold transition hover:bg-background disabled:opacity-60";

function FormError({ text }: { text: string | null }) {
  return text ? (
    <p role="alert" className="text-sm text-danger">
      {text}
    </p>
  ) : null;
}

export function SignInForms({ request, googleFailed }: { request: string; googleFailed: boolean }) {
  const [state, action, pending] = useActionState(signInDriver, none);
  const [google, googleAction, googlePending] = useActionState(signInDriverWithGoogle, none);
  return (
    <div className="space-y-5">
      <form action={googleAction} className="space-y-2">
        <input type="hidden" name="request" value={request} />
        <button type="submit" disabled={googlePending} className={SECONDARY}>
          {googlePending ? "Redirecting…" : "Continue with Google"}
        </button>
        <FormError
          text={google.error ?? (googleFailed ? "Couldn't sign in with Google. Try again, or sign in with email." : null)}
        />
      </form>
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
    <form action={signOutDriver} className="mt-2 text-sm text-muted">
      <input type="hidden" name="request" value={request} />
      Signed in as {email}.{" "}
      <button type="submit" className="text-accent hover:underline">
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
      <button type="submit" name="answer" value="deny" disabled={pending} className={SECONDARY}>
        Don&apos;t allow
      </button>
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

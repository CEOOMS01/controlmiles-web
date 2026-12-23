import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { createGigClient } from "@/lib/supabase/gig-server";
import { ConsentForm, DisconnectButton, SignInForms, SignedInAs } from "./forms";
import { connectQuery, parseConnectRequest } from "./request";

export const metadata: Metadata = { title: "Connected apps — ControlMiles", robots: { index: false } };

type Grant = { id: string; app_name: string; created_at: string };

function Shell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm">
        <Image src="/logo_controlmiles.png" alt="ControlMiles" width={48} height={48} className="mb-6 rounded-xl" priority />
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {children}
      </div>
    </main>
  );
}

// With a request (request.ts): sign in, then allow or not. Without one: the apps connected and how to end them.
export default async function ConnectPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(await searchParams)) if (typeof v === "string") params.set(k, v);

  const supabase = await createGigClient();
  const request = parseConnectRequest(params);
  const query = request ? connectQuery(request) : "";

  let appName: string | null = null;
  if (request) {
    const { data } = await supabase.rpc("connector_app_info", {
      p_client_id: request.clientId,
      p_redirect_uri: request.redirectUri,
    });
    appName = typeof data === "string" ? data : null;
  }
  // Something asked, but not a request we know: never offer a sign-in for it.
  if (!appName && (request || params.has("client_id"))) {
    return (
      <Shell title="This connection request is not valid">
        <p className="mt-2 text-sm text-muted">Go back to the app you came from and try again.</p>
      </Shell>
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <Shell title={appName ? `Connect ${appName}` : "Connected apps"}>
        <p className="mt-2 mb-8 text-sm text-muted">Sign in with your ControlMiles account.</p>
        <SignInForms request={query} googleFailed={params.get("oauth_error") === "1"} />
      </Shell>
    );
  }

  if (appName) {
    return (
      <Shell title={`${appName} wants to see your business trips`}>
        <SignedInAs email={user.email ?? ""} request={query} />
        <p className="mt-6 text-sm">
          {appName} will see the date, miles, gig app and purpose of your business trips. It won&apos;t see your
          personal trips, your routes or your password.
        </p>
        <ConsentForm request={query} />
      </Shell>
    );
  }

  const { data } = await supabase.rpc("connector_my_grants");
  const grants = (data ?? []) as Grant[];
  return (
    <Shell title="Connected apps">
      <SignedInAs email={user.email ?? ""} request="" />
      {grants.length === 0 ? (
        <p className="mt-6 text-sm text-muted">No apps connected.</p>
      ) : (
        <ul className="mt-6 divide-y divide-border">
          {grants.map((g) => (
            <li key={g.id} className="flex items-center justify-between gap-4 py-3 text-sm">
              <span>
                {g.app_name}
                <span className="block text-xs text-muted">
                  Connected {new Date(g.created_at).toLocaleDateString("en-US", { dateStyle: "medium" })}
                </span>
              </span>
              <DisconnectButton grant={g.id} />
            </li>
          ))}
        </ul>
      )}
    </Shell>
  );
}

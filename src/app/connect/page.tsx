import type { Metadata } from "next";
import { createGigClient } from "@/lib/supabase/gig-server";
import { CancelButton, ConsentForm, DisconnectButton, SignInForms, SignedInAs } from "./forms";
import { connectQuery, parseConnectRequest } from "./request";
import { Heading, RequestView, Shell } from "./view";

export const metadata: Metadata = { title: "Connected apps — ControlMiles", robots: { index: false } };

type Grant = { id: string; app_name: string; created_at: string };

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
      <Shell>
        <Heading>This connection request is not valid</Heading>
        <p className="mt-3 text-[15px] text-muted">Go back to the app you came from and try again.</p>
      </Shell>
    );
  }

  const googleFailed = params.get("oauth_error") === "1";
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (request && appName) {
    return (
      <RequestView clientId={request.clientId} appName={appName}>
        {user ? (
          <>
            <SignedInAs email={user.email ?? ""} request={query} />
            <ConsentForm request={query} />
          </>
        ) : (
          <>
            <h2 className="mb-6 text-lg font-semibold tracking-tight">Sign in with your ControlMiles account</h2>
            <SignInForms request={query} googleFailed={googleFailed} />
            <CancelButton request={query} />
          </>
        )}
      </RequestView>
    );
  }

  if (!user) {
    return (
      <Shell>
        <div className="mx-auto max-w-sm">
          <Heading>Connected apps</Heading>
          <p className="mt-3 mb-8 text-[15px] text-muted">Sign in with your ControlMiles account.</p>
          <SignInForms request="" googleFailed={googleFailed} />
        </div>
      </Shell>
    );
  }

  const { data } = await supabase.rpc("connector_my_grants");
  const grants = (data ?? []) as Grant[];
  return (
    <Shell>
      <Heading>Connected apps</Heading>
      <div className="mt-6" />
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

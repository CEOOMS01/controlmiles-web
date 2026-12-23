// What a connected app sends the driver here with (OAuth 2 authorization code + PKCE):
//   /connect?response_type=code&client_id=…&redirect_uri=…&state=…&code_challenge=…&code_challenge_method=S256
// Whether the app and its return address are registered is checked by the database (connector_app_info).

export type ConnectRequest = { clientId: string; redirectUri: string; state: string; codeChallenge: string };

/** Remembers the request while the driver is at Google; read and cleared by /connect/callback. */
export const REQUEST_COOKIE = "cm_connect_request";

export function parseConnectRequest(params: URLSearchParams): ConnectRequest | null {
  const clientId = params.get("client_id") ?? "";
  const redirectUri = params.get("redirect_uri") ?? "";
  const state = params.get("state") ?? "";
  const codeChallenge = params.get("code_challenge") ?? "";
  const ok =
    params.get("response_type") === "code" &&
    params.get("code_challenge_method") === "S256" &&
    /^[a-z0-9_-]{3,40}$/.test(clientId) &&
    /^[A-Za-z0-9_-]{43}$/.test(codeChallenge) &&
    redirectUri.length > 0 &&
    redirectUri.length <= 500 &&
    state.length > 0 &&
    state.length <= 200;
  return ok ? { clientId, redirectUri, state, codeChallenge } : null;
}

export function connectQuery(r: ConnectRequest): string {
  return new URLSearchParams({
    response_type: "code",
    client_id: r.clientId,
    redirect_uri: r.redirectUri,
    state: r.state,
    code_challenge: r.codeChallenge,
    code_challenge_method: "S256",
  }).toString();
}

export function returnUrl(r: ConnectRequest, answer: Record<string, string>): string {
  const url = new URL(r.redirectUri);
  for (const [k, v] of Object.entries({ ...answer, state: r.state })) url.searchParams.set(k, v);
  return url.toString();
}

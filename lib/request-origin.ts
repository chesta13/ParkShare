import type { NextRequest } from "next/server";

export function isTrustedMutation(headers: Headers, expectedOrigin: string): boolean {
  const fetchSite = headers.get("sec-fetch-site");
  if (fetchSite !== null && fetchSite !== "same-origin") return false;

  const origin = headers.get("origin");
  return origin === null ? fetchSite === "same-origin" : origin === expectedOrigin;
}

export function rejectUntrustedMutation(request: NextRequest): Response | undefined {
  const host = request.headers.get("host") || request.nextUrl.host;
  const expectedOrigin = process.env.PARKSHARE_ORIGIN || `${request.nextUrl.protocol}//${host}`;
  if (!isTrustedMutation(request.headers, expectedOrigin)) {
    return Response.json({ error: "Untrusted request origin." }, { status: 403 });
  }
}

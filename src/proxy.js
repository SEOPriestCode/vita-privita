import { NextResponse } from "next/server";

const UK_HOSTS = new Set(["vitaprivita.co.uk", "www.vitaprivita.co.uk"]);
const NG_HOSTS = new Set(["vitaprivita.com.ng", "www.vitaprivita.com.ng"]);

export function proxy(request) {
  const { pathname, search } = request.nextUrl;
  const rawHost =
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    "";
  const host = rawHost.split(":")[0].toLowerCase();

  const isUKHost = UK_HOSTS.has(host) || host.includes("co.uk");
  const isNGHost = NG_HOSTS.has(host) || host.includes("com.ng");
  const isUkPrefixed = pathname === "/uk" || pathname.startsWith("/uk/");
  const strippedUkPath =
    pathname === "/uk" ? "/" : pathname.replace(/^\/uk/, "") || "/";

  // Production UK domain: consolidate legacy /uk/* URLs to root paths via 301
  if (isUKHost) {
    if (isUkPrefixed) {
      const target = new URL(`${strippedUkPath}${search}`, "https://vitaprivita.co.uk");
      return NextResponse.redirect(target, 301);
    }
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-vp-region", "UK");
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  // Production NG domain: redirect any /uk/* URLs to vitaprivita.co.uk via 301
  if (isNGHost) {
    if (isUkPrefixed) {
      const target = new URL(`${strippedUkPath}${search}`, "https://vitaprivita.co.uk");
      return NextResponse.redirect(target, 301);
    }
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-vp-region", "NG");
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  // Localhost / preview deployments: allow /uk/* to preview UK cleanly via internal rewrite
  const requestHeaders = new Headers(request.headers);
  if (isUkPrefixed) {
    requestHeaders.set("x-vp-region", "UK");
    requestHeaders.set("x-vp-preview-prefix", "/uk");
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = strippedUkPath;
    return NextResponse.rewrite(rewriteUrl, { request: { headers: requestHeaders } });
  }

  requestHeaders.set("x-vp-region", "NG");
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)",
  ],
};

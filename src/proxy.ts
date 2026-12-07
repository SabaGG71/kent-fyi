import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * The wine label prints the address in capitals (HTTPS://KENT.FYI/WINE), and pages are matched by exact case,
 * so a page typed in capitals is sent to its lower-case address rather than a 404.
 */
const PAGES = new Set(["/wine", "/dinner", "/run"]);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const lower = pathname.toLowerCase().replace(/\/+$/, "");
  if (lower !== pathname && PAGES.has(lower)) {
    const url = request.nextUrl.clone();
    url.pathname = lower;
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/:page"] };

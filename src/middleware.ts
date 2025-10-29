import { NextRequest, NextResponse } from "next/server";

// Local-only demo by default. For an authenticated hosted environment, opt in
// only after configuring access control and rate limits at the reverse proxy.
export function middleware(req: NextRequest) {
  if (process.env.NODE_ENV === "production" && process.env.ENABLE_CLOUD_DEMO !== "true") {
    return NextResponse.json({ error: "API disabled in production by default" }, { status: 403 });
  }
  const origin = req.headers.get("origin");
  if (origin && origin !== req.nextUrl.origin) {
    return NextResponse.json({ error: "Cross-origin requests are not allowed" }, { status: 403 });
  }
  return NextResponse.next();
}
export const config = { matcher: ["/api/:path*"] };

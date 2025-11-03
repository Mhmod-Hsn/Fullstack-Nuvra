import { NextFetchEvent, NextRequest, NextResponse } from "next/server";
import { CustomMiddleware } from "./chain";
const API_AUTH_PREFIX = "/api";
const LANGS = ["en", "ro"];

export function withLocale(nextMiddleware: CustomMiddleware) {
  console.log("withLocale");
  return async (request: NextRequest, event: NextFetchEvent) => {
    const response = NextResponse.next();

    // skip if url stars with /api
    if (
      request.nextUrl.pathname.startsWith(API_AUTH_PREFIX)
    ) {
      return nextMiddleware(request, event, response);
    }

    // Extract locale from pathname to use for settings request
    const { pathname } = request.nextUrl;
    const currentLocale = pathname.split("/")[1];

    // Redirect if there is no locale
    if (!currentLocale || !LANGS.includes(currentLocale)) {
      request.nextUrl.pathname = `/${LANGS[0]}${pathname}`;
      return NextResponse.redirect(request.nextUrl);
    }
    
    return nextMiddleware(request, event, response);
  };
}

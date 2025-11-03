import { apiConfig, i18nConfig } from "@/config";
import { Locale } from "@/types/i18n";
import { NextFetchEvent, NextRequest, NextResponse } from "next/server";
import { CustomMiddleware } from "./chain";

export function withLocale(nextMiddleware: CustomMiddleware) {
	return async (request: NextRequest, event: NextFetchEvent) => {
		const response = NextResponse.next();

		// Skip if URL starts with /api
		if (request.nextUrl.pathname.startsWith(apiConfig.authPrefix)) {
			return nextMiddleware(request, event, response);
		}

		// Extract locale from pathname
		const { pathname } = request.nextUrl;
		const currentLocale = pathname.split("/")[1];

		// Redirect if there is no locale or locale is invalid
		const isValidLocale =
			currentLocale && i18nConfig.locales.includes(currentLocale as Locale);
		if (!isValidLocale) {
			request.nextUrl.pathname = `/${i18nConfig.defaultLocale}${pathname}`;
			return NextResponse.redirect(request.nextUrl);
		}

		return nextMiddleware(request, event, response);
	};
}

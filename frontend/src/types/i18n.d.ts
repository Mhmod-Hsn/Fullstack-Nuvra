import { i18nConfig } from "@/config";

export type Locale = (typeof i18nConfig.locales)[number];
export type Translations = Record<string, string>;

export interface PageParams {
	params: Promise<{ locale: Locale }>;
}

import { getTranslations } from "@/i18n/getTranslations";
import { Locale, Translations } from "@/types/i18n";

/**
 * Hook to get translations in Server Components
 * Usage: const t = await useTranslations(locale);
 */
export async function useServerTranslations(locale: Locale): Promise<Translations> {
  return await getTranslations(locale);
}

/**
 * Translation helper that returns a function for easier usage
 * Usage: const t = createTranslator(translations); then t('home_title')
 */
export function createTranslator(translations: Translations) {
  return (key: string, fallback?: string): string => {
    return translations[key] || fallback || key;
  };
}

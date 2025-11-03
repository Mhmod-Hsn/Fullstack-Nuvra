"use client";

import { i18nConfig, navigation } from "@/config";
import { Translations } from "@/types/i18n";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

interface HeaderProps {
  translations: Translations;
}

export const Header = ({ translations }: HeaderProps) => {
  const params = useParams();
  const pathname = usePathname();

  const locale = params.locale as string;
  const pathnameWithoutLocale = pathname.replace(`/${locale}`, "") || "/home";

  return (
    <header className="bg-white border-b border-gray-200 dark:bg-gray-900 dark:border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo & Navigation */}
          <div className="flex items-center gap-8">
            <Link href={`/${locale}/home`} className="text-2xl font-bold">
              Logo
            </Link>
            <nav className="hidden md:flex">
              <ul className="flex space-x-6">
                {navigation.headerLinks.map((link) => {
                  const isActive = pathnameWithoutLocale === link.href;
                  return (
                    <li key={link.href}>
                      <Link
                        href={`/${locale}${link.href}`}
                        className={`
                          px-3 py-2 rounded-md text-sm font-medium transition-colors
                          ${isActive 
                            ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300" 
                            : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                          }
                        `}
                      >
                        {translations[link.labelKey] || link.labelKey}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Language Switcher */}
          <div className="flex items-center gap-2">
            {i18nConfig.locales.map((lang) => {
              const isActive = locale === lang;
              return (
                <Link
                  key={lang}
                  href={`/${lang}${pathnameWithoutLocale}`}
                  className={`
                    px-4 py-2 rounded-md text-sm font-semibold uppercase transition-all
                    ${isActive
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                    }
                  `}
                  aria-label={`Switch to ${lang}`}
                >
                  {lang}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
};

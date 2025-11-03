"use client";

import { HEADER_LINKS, LANGS } from "@/const";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useEffect } from "react";

export const Header = () => {
	// current locale can be extracted from the URL if needed
	const params = useParams();
	const pathname = usePathname();
	const { translations, setLanguage } = useLanguage();

	const locale = params.locale as "en" | "ro";
	const pathnameWithoutLocale = pathname.replace(`/${locale}`, "");

	// Sync URL locale with context language
	useEffect(() => {
		if (locale) {
			setLanguage(locale);
		}
	}, [locale, setLanguage]);

	return (
		<header className="p-4 bg-gray-200 dark:bg-gray-900 flex justify-between items-center">
			<div className="flex items-center gap-8">
				<h1 className="text-2xl font-bold">Logo</h1>
				<nav>
					<ul className="flex space-x-4">
						{HEADER_LINKS.map((link) => (
							<li key={link.href}>
								<Link
									href={`/${locale}/${link.href}`}
									className={` hover:underline 
										px-3 py-1 rounded
										${pathnameWithoutLocale === `/${link.href}` ? "font-bold bg-blue-500" : ""}`}
								>
									{translations[`nav_${link.label}`] || link.label}
								</Link>
							</li>
						))}
					</ul>
				</nav>
			</div>
			<div className="flex items-center gap-2">
				{LANGS.map((lang) => (
					<Link
						key={lang}
						href={`/${lang}${pathnameWithoutLocale}`}
						className={` hover:underline 
							px-3 py-1 rounded
							${locale === lang ? "font-bold bg-blue-500" : ""}`}
					>
						{lang}
					</Link>
				))}
			</div>
		</header>
	);
};

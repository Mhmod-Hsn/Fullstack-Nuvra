"use client";

import { HEADER_LINKS, LANGS } from "@/const";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

export const Header = () => {
	// current locale can be extracted from the URL if needed
	const params = useParams();
	const pathname = usePathname();

	const locale = params.locale;
	const pathnameWithoutLocale = pathname.replace(`/${locale}`, "");

	return (
		<header className="p-4 bg-gray-200 dark:bg-gray-800 flex justify-between items-center">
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
									{link.label}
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

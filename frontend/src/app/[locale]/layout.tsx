import { Header } from "@/components/Header";
import { LanguageProvider } from "@/context/LanguageContext";
import "@/styles/globals.css";
import { Locale } from "@/types/i18n";

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Nuvra - Multi-language App",
	description: "Technical assessment with Next.js App Router and i18n",
};

export default async function RootLayout({
	children,
	params,
}: Readonly<{
	children: React.ReactNode;
	params: Promise<{ locale: Locale }>;
}>) {
	const { locale } = await params;

	return (
		<html lang={locale}>
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<LanguageProvider>
					<Header />
					{children}
				</LanguageProvider>
			</body>
		</html>
	);
}

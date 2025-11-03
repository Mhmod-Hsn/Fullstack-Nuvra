import { getTranslations } from "@/i18n/getTranslations";

export default async function About({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const locale = (await params).locale;
	const translations = await getTranslations(locale);

	return (
		<div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
			<main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center text-center py-32 px-16 bg-white dark:bg-black sm:items-start">
				<h1 className="text-6xl w-full mb-8">{translations.about_title}</h1>
				<p className="text-xl w-full">{translations.about_content}</p>
			</main>
		</div>
	);
}

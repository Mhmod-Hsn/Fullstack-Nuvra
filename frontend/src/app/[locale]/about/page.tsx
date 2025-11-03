import { PageContent, PageLayout, PageTitle } from "@/components/Layout";
import { getTranslations } from "@/i18n/getTranslations";
import { createTranslator } from "@/i18n/helpers";
import { PageParams } from "@/types/i18n";

export default async function AboutPage({ params }: PageParams) {
	const { locale } = await params;
	const translations = await getTranslations(locale);
	const t = createTranslator(translations);

	return (
		<PageLayout>
			<PageTitle>{t("about_title")}</PageTitle>
			<PageContent>
				<p>{t("about_content")}</p>
			</PageContent>
		</PageLayout>
	);
}

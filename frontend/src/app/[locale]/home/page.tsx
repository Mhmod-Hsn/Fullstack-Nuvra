import { PageContent, PageLayout, PageTitle } from "@/components/Layout";
import { getTranslations } from "@/i18n/getTranslations";
import { createTranslator } from "@/i18n/helpers";
import { PageParams } from "@/types/i18n";

export default async function HomePage({ params }: PageParams) {
	const { locale } = await params;
	const translations = await getTranslations(locale);
	const t = createTranslator(translations);

	return (
		<PageLayout>
			<PageTitle>{t("home_title")}</PageTitle>
			<PageContent>
				<p>{t("home_content")}</p>
			</PageContent>
		</PageLayout>
	);
}

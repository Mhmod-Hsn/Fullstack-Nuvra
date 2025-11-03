import fs from "fs/promises";
import path from "path";

export const getTranslations = async (
	locale: string
): Promise<Record<string, string>> => {
	try {
		// Read from file system (server-side only)
		const filePath = path.join(
			process.cwd(),
			"public",
			"locales",
			locale,
			"translations.json"
		);
		const fileContents = await fs.readFile(filePath, "utf8");
		const data = JSON.parse(fileContents);
		return data;
	} catch (error) {
		console.error(`Failed to load translations for locale: ${locale}`, error);
		return {};
	}
};

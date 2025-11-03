import { LANGS } from "@/const";

export type Locale = typeof LANGS[number];
export type Translations = Record<string, string>;
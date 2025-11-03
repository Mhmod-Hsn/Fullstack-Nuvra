// Configuration constants for i18n
export const i18nConfig = {
  defaultLocale: "en" as const,
  locales: ["en", "ro"] as const,
} as const;

// API configuration
export const apiConfig = {
  authPrefix: "/api",
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000",
} as const;

// Navigation configuration
export const navigation = {
  headerLinks: [
    { href: "/home", labelKey: "nav_home" },
    { href: "/about", labelKey: "nav_about" },
  ],
} as const;

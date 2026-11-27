import { newbornBuild, newbornPublicPaths } from "./newbornBuild";

export type Locale = "ja" | "en";

const standardPaths = ["/", "/about/", "/works/", "/price/", "/flow/", "/faq/"];
export const localizedPaths = [
  ...standardPaths,
  ...(newbornBuild.enabled ? newbornPublicPaths : []),
];
export const indexablePaths = [
  ...standardPaths,
  ...(newbornBuild.releaseCandidate ? newbornPublicPaths : []),
];

export const localize = (locale: Locale) => (ja: string, en: string) => locale === "en" ? en : ja;
export const localeFromPath = (path: string): Locale => /^\/en(?:\/|$)/.test(path) ? "en" : "ja";
export const localizedHref = (locale: Locale, href: string) => locale === "en" ? `/en${href}` : href;

export function languagePair(pathname: string) {
  const jaPath = pathname.replace(/^\/en(?=\/|$)/, "").replace(/\/?$/, "/");
  if (!localizedPaths.includes(jaPath)) return undefined;
  return { ja: jaPath, en: localizedHref("en", jaPath) };
}

export const taxNote = "Tax included · Same rate on all days";
export const pricingPolicy = "All prices include tax. Rates are the same on weekdays, weekends and public holidays.";

import { getLanguageCodes } from './translations';

export const DEFAULT_LANGUAGE = 'en';
export const SUPPORTED_LANGUAGES = getLanguageCodes();

export function isSupportedLanguage(lang: string): boolean {
  return SUPPORTED_LANGUAGES.includes(lang);
}

export function getLanguageOrDefault(lang?: string): string {
  if (!lang) {
    return DEFAULT_LANGUAGE;
  }

  return isSupportedLanguage(lang) ? lang : DEFAULT_LANGUAGE;
}

export function buildLocalizedPath(lang: string, pathWithoutLang = '/'): string {
  const normalizedLang = getLanguageOrDefault(lang);
  const normalizedPath = pathWithoutLang === '/' ? '/' : `/${pathWithoutLang.replace(/^\/+|\/+$/g, '')}/`;

  if (normalizedPath === '/') {
    return `/lang/${normalizedLang}/`;
  }

  return `/lang/${normalizedLang}${normalizedPath}`;
}
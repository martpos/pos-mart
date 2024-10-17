import { match } from '@formatjs/intl-localematcher';
import Negotiator from 'negotiator';

export let locales = ['es', 'en'];
export let defaultLocale = 'es';

export function detectLanguage(acceptLanguage: string) {
  let headers = { 'accept-language': acceptLanguage };
  let languages = new Negotiator({
    headers,
  }).languages();
  const langDetected = match(languages, locales, defaultLocale);
  return { langDetected };
}

export function getLanguage(acceptLanguage: string, pathname: string) {
  const { langDetected } = detectLanguage(acceptLanguage);
  const langPath = pathname.slice(1, 3);
  const langDefault = locales.includes(langPath) ? langPath : langDetected;
  return { langDefault, langPath, langDetected };
}

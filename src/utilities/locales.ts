import { enUS, Locale } from 'date-fns/locale';
import { es } from 'date-fns/locale';

export const locales: { [key: string]: Locale } = {
  en: enUS,
  es: es,
};

export const getLocaleFormat = (lang: string) => locales[lang] || enUS;

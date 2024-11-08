import type { NextRequest } from 'next/server';
import { detectLanguage } from './utilities';

const i18nConfig = {
  locales: ['en', 'es'],
  defaultLocale: 'en',
  prefixDefault: true,
  localeDetector: (request: NextRequest) => {
    const acceptLanguage = request.headers.get('accept-language') || 'en-US,en;q=0.5';
    return detectLanguage(acceptLanguage).langDetected;
  },
};

export default i18nConfig;

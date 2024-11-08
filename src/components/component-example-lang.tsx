'use client';

import i18nConfig from '@/i18n-config';
import { useCurrentLocale } from 'next-i18n-router/client';
import { useTranslation } from 'react-i18next';

export function ComponentExampleLang() {
  const locale = useCurrentLocale(i18nConfig);
  const { t } = useTranslation();

  return (
    <div>
      {t('lang')}
      <br />
      {locale}
    </div>
  );
}

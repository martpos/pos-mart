import { LanguageChanger } from '@/components';
import { ComponentExampleLang } from '@/components/component-example-lang';
import { Button } from '@/components/ui/button';
import initTranslations from '@/i18n';
import Link from 'next/link';

const i18nNamespaces = ['home'];

export default async function page({
  params,
}: {
  params: Promise<{
    lang: string;
  }>;
}) {
  const { lang } = await params;
  const { t } = await initTranslations(lang, i18nNamespaces);

  return (
    <div>
      <h1>Home Page</h1>
      Server Component : {t('lang')}
      <br />
      Client Component {<ComponentExampleLang />}
      <LanguageChanger />
      <Button asChild>
        <Link href={`/${lang}/pos`}>Enter POS</Link>
      </Button>
    </div>
  );
}

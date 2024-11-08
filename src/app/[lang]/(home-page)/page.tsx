import { LanguageChanger } from '@/components';
import { ComponentExampleLang } from '@/components/component-example-lang';
import initTranslations from '@/i18n';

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
    </div>
  );
}

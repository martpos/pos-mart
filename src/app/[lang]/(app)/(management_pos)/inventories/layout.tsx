import { TranslationsProvider } from '@/components';
import initTranslations from '@/i18n';

const namespaces = ['inventories'];

export default async function LayoutInventories({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const { resources } = await initTranslations(lang, namespaces);

  return (
    <TranslationsProvider namespaces={namespaces} locale={lang} resources={resources}>
      {children}
    </TranslationsProvider>
  );
}

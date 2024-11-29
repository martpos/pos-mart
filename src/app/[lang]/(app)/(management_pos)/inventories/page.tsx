import { Metadata } from 'next';
import { ButtonCreateInventory } from './_components';
import { ExplorerInventory } from './_components/explorer-inventory';
import initTranslations from '@/i18n';

export const metadata: Metadata = {
  title: 'Inventories',
};

export default async function PageInventory({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const { t } = await initTranslations(lang, ['inventories']);

  return (
    <div>
      <header className="flex max-sm:flex-col gap-5 justify-between w-full py-8">
        <div>
          <h1>{t('inventories.title')}</h1>
          <p>{t('inventories.description')}</p>
        </div>
        <ButtonCreateInventory />
      </header>
      <ExplorerInventory />
    </div>
  );
}

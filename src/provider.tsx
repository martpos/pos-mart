'use client';

import { Toaster } from 'sonner';
import { ThemeProvider } from './components';
import { MartSessionProvider } from './contexts/session';
import { DictionaryProvider, InventoriesProvider, InventoryActionsProvider, SearchInventoryProvider } from './contexts';
import { getDictionary } from './utilities';
import { CashRegistersProvider } from './contexts/cash-registers/cash-registers';

export async function Provider({ children, lang }: { children?: React.ReactNode; lang: string }) {
  const dict = await getDictionary(lang);

  return (
    <DictionaryProvider dict={dict} lang={lang}>
      <MartSessionProvider>
        <ThemeProvider attribute="class" defaultTheme="dark">
          <InventoriesProvider>
            <SearchInventoryProvider>
              <InventoryActionsProvider>
                <CashRegistersProvider>{children}</CashRegistersProvider>
              </InventoryActionsProvider>
            </SearchInventoryProvider>
          </InventoriesProvider>
          <Toaster position="top-center" />
        </ThemeProvider>
      </MartSessionProvider>
    </DictionaryProvider>
  );
}

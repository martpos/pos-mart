import { Toaster } from 'sonner';
import { ThemeProvider } from './components';
import {
  DictionaryProvider,
  InventoriesProvider,
  InventoryActionsProvider,
  SearchInventoryProvider,
} from './contexts';
import { CashRegistersProvider } from './contexts/cash-registers/cash-registers';
import { MartSessionProvider } from './contexts/session';
import { Dictionary } from './models';

export function Provider({
  children,
  lang,
  dict,
}: {
  children?: React.ReactNode;
  lang: string;
  dict: Dictionary;
}) {
  return (
    <DictionaryProvider dict={dict} lang={lang}>
      <MartSessionProvider>
        <ThemeProvider disableTransitionOnChange attribute="class" defaultTheme="dark">
          <InventoriesProvider>
            <SearchInventoryProvider>
              <InventoryActionsProvider>
                <CashRegistersProvider>{children}</CashRegistersProvider>
              </InventoryActionsProvider>
            </SearchInventoryProvider>
          </InventoriesProvider>
          <Toaster closeButton richColors position="top-center" />
        </ThemeProvider>
      </MartSessionProvider>
    </DictionaryProvider>
  );
}

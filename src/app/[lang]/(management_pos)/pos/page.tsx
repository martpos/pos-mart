import { InputSearch } from '@/components';
import { ListCashRegisters } from './_components/list-cash-registers';
import { InitialStateBoxes } from './_components/initial-state';

export default function Page() {
  return (
    <InitialStateBoxes>
      <div className="flex flex-col pb-7 gap-7 w-full h-full">
        <header className="border-b dark:border-muted/50 dark:bg-card bg-accent py-[55px]">
          <div className="container mx-auto px-4 lg:px-20">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 sm:gap-10">
              <div className="flex flex-col gap-2 flex-grow w-full sm:w-auto">
                <h1 className="text-3xl font-semibold tracking-tight">POS</h1>
                <p className="text-muted-foreground text-sm">
                  Select a cash register to start a sale
                </p>
              </div>
            </div>
          </div>
        </header>
        <nav className="container flex flex-col gap-7 mx-auto px-4 lg:px-20">
          <div>
            <InputSearch />
          </div>
          <ListCashRegisters />
        </nav>
      </div>
    </InitialStateBoxes>
  );
}

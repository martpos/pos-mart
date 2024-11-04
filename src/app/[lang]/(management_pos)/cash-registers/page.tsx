import { ButtonCreateBox, TableCashRegisters } from './_components';
import { CashRegistersInitialStore } from './_components/cash-registers-initial-store';

export default function PageCashRegisters() {
  return (
    <CashRegistersInitialStore>
      <div className="flex flex-col pb-7 gap-7 w-full h-full">
        <header className="border-b dark:border-muted/50 py-[55px]">
          <div className="container mx-auto px-4 lg:px-20">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 sm:gap-10">
              <div className="flex flex-col gap-4 flex-grow w-full sm:w-auto">
                <h1 className="text-3xl font-semibold tracking-tight">Cash Registers</h1>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <ButtonCreateBox />
              </div>
            </div>
          </div>
        </header>
        <div className="container flex flex-col gap-7 mx-auto px-4 lg:px-20">
          <TableCashRegisters />
        </div>
      </div>
    </CashRegistersInitialStore>
  );
}

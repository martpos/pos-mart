import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { DATA_CASH_REGISTERS_MOCK } from './_data/cash-registers-mock';
import { CardCashRegister } from './_components';

export default function PagePOS() {
  return (
    <div>
      <header className="flex max-sm:flex-col gap-5 justify-between w-full py-8">
        <div>
          <h1>POS</h1>
          <p>Enter a box to sell your products</p>
        </div>
      </header>
      <div className="space-y-5">
        <div className="relative">
          <Search className="absolute w-5 h-5 left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <Input type="text" placeholder="Search..." className="pl-10" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DATA_CASH_REGISTERS_MOCK.map((cr) => (
            <CardCashRegister key={cr.mmid} cash_register={cr} />
          ))}
        </div>
      </div>
    </div>
  );
}

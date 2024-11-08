import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Search } from 'lucide-react';
import { Metadata } from 'next';
import { CardCashRegister } from './_components';
import { DATA_CASH_REGISTERS_MOCK } from './_data/cash-registers-mock';

export const metadata: Metadata = {
  title: 'Cash Registers',
};

export default function PageCashRegisters() {
  return (
    <div>
      <header className="flex max-sm:flex-col gap-5 justify-between w-full py-8">
        <div>
          <h1>Cash Registers</h1>
          <p>Manage your boxes</p>
        </div>
        <div className="flex max-sm:flex-col gap-3">
          <Button className="max-sm:w-full" variant="outline">
            Go To POS
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="max-sm:w-full">Create Cash Register</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Cash Register</DialogTitle>
                <DialogDescription>Have better control of your sales</DialogDescription>
              </DialogHeader>
              <form>
                <div className="grid gap-4 py-4">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Name cash register" className="col-span-3" />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="button">Create</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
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

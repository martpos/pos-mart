'use client';

import { Button, Card, CardHeader, CardTitle, H1, H3, InputSearch, SplitViewLayout } from '@/components';
import { createCashRegistersService, getCashRegistersService } from '@/services';

import { Plus } from 'lucide-react';
import { useEffect } from 'react';

export function Header() {
  return (
    <div className="flex flex-col gap-5">
      <H1>Cash Registers</H1>
      <div className="flex flex-col gap-2">
        <Card className="shadow-none bg-muted border-none w-full">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-normal">Cash Registers</CardTitle>
            <span className="font-normal pr-3">0</span>
          </CardHeader>
        </Card>
        <Card className="shadow-none bg-muted border-none w-full">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-normal">Closures</CardTitle>
            <span className="font-normal pr-3">0</span>
          </CardHeader>
        </Card>
        <Card className="shadow-none bg-muted border-none w-full">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-normal">Bills</CardTitle>
            <span className="font-normal pr-3">0</span>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}

export default function PageCashRegisters() {
  useEffect(() => {
    getCashRegistersService();
  }, []);

  return (
    <SplitViewLayout sidebar={<Header />}>
      <div className="flex flex-col gap-5 w-full">
        <div className="flex flex-col lg:hidden gap-3">
          <H1>Cash Registers</H1>
          <div className="flex gap-2">
            <Card className="shadow-none bg-muted border-none w-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-sm font-normal">Cash Registers</CardTitle>
                <span className="font-normal pr-3">0</span>
              </CardHeader>
            </Card>
            <Card className="shadow-none bg-muted border-none w-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-sm font-normal">Closures</CardTitle>
                <span className="font-normal pr-3">0</span>
              </CardHeader>
            </Card>
            <Card className="shadow-none bg-muted border-none w-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-sm font-normal">Bills</CardTitle>
                <span className="font-normal pr-3">0</span>
              </CardHeader>
            </Card>
          </div>
        </div>
        <div>
          <H3>Browse</H3>
          <div className="flex gap-3 items-center">
            <InputSearch />
            <Button onClick={createCashRegistersService} className="flex items-center gap-1">
              <Plus className="icon" />
              <span>Create</span>
            </Button>
          </div>
        </div>
        <div className="flex bg-background h-[400px] flex-col gap-3 items-center border-dotted rounded-lg justify-center">
          <span className="text-sm text-neutral-500">You do not have cash registers created</span>
        </div>
        <div className="flex flex-wrap gap-5 justify-between w-full">
          {/* <CardCashRegister />
          <CardCashRegister />
          <CardCashRegister />
          <CardCashRegister />
          <CardCashRegister /> */}
        </div>
      </div>
    </SplitViewLayout>
  );
}

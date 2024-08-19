'use client';

import { Button, DialogForm, InputSearch } from '@/components';
import {
  SplitView,
  SplitViewContent,
  SplitViewSBHeader,
  SplitViewSideBar,
  SplitViewTitle,
  SplitViewTrigger,
} from '@/components/split-view';
import { useCashRegisters } from '@/contexts/cash-registers/cash-registers';
import { cn } from '@/models';
import { createCashRegistersService } from '@/services';
import { Loader2, Plus } from 'lucide-react';
import { CardCashRegister } from './components';

function ModalCreateBox({
  children = (
    <Button variant="outline" className="w-full">
      Create Folder
    </Button>
  ),
}: cn) {
  const { refreshBoxes } = useCashRegisters();

  return (
    <DialogForm
      dialog={{
        trigger: children,
        title: 'Create Box',
        buttons: {
          closed: 'Cancel',
          success: 'Create',
        },
      }}
      form={{
        inputs: [
          {
            label: 'Name',
            placeholder: 'Enter name box',
            register: 'name',
            options: {
              required: {
                value: true,
                message: 'Name is required',
              },
              maxLength: {
                value: 25,
                message: `The maximum character is 25`,
              },
            },
            default_message: 'Name is required',
          },
        ],
        async handleSubmit(data) {
          createCashRegistersService(data.name);
          refreshBoxes();
        },
      }}
    />
  );
}

export default function Page() {
  const { boxes, dataBoxex } = useCashRegisters();

  return (
    <SplitView defaultValue="boxes">
      <SplitViewSideBar>
        <SplitViewSBHeader>
          <SplitViewTitle>Cash Registers</SplitViewTitle>
        </SplitViewSBHeader>
        <SplitViewTrigger value="boxes">Boxes</SplitViewTrigger>
        <SplitViewTrigger disabled>Cash Closings</SplitViewTrigger>
        <SplitViewTrigger disabled>Products Sold</SplitViewTrigger>
      </SplitViewSideBar>
      <SplitViewContent value="boxes">
        <div className="flex flex-col gap-3 w-full">
          <div className="flex gap-3 items-center">
            <InputSearch />
            <ModalCreateBox>
              <Button className="flex items-center gap-1">
                <Plus className="icon" />
                <span>New Box</span>
              </Button>
            </ModalCreateBox>
          </div>
          <div className="flex flex-wrap gap-3 w-full">
            {boxes?.map(({ uuid, updatedAt, inventories, name }) => {
              return (
                <CardCashRegister
                  id={uuid}
                  inventories={inventories.length}
                  title={name}
                  last_updated={updatedAt}
                  key={uuid}
                />
              );
            })}
            {dataBoxex === undefined && (
              <div className="w-full text-muted-foreground gap-1 flex-col h-[400px] flex justify-center items-center">
                <Loader2 className="animate-spin w-4 h-4" />
              </div>
            )}
            {dataBoxex?.code === 404 && (
              <div className="w-full text-muted-foreground gap-1 flex-col h-[400px] flex justify-center items-center">
                <p className="text-sm">{dataBoxex.message}</p>
              </div>
            )}
          </div>
        </div>
      </SplitViewContent>
    </SplitView>
  );
}

'use client';

import { Button, Form, H3 } from '@/components';
import { useDictionary } from '@/contexts';
import { useBoxesStore, useBoxStore } from '@/store';
import { Loader } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function Configurations({ aCashRegister }: { aCashRegister: any }) {
  const { refresh, push } = useRouter();
  const { lang } = useDictionary();
  const { refreshBoxes } = useBoxesStore();
  const { deleteBox, isDeletingBox, updateBox } = useBoxStore();

  return (
    <article className="pb-10 flex flex-col gap-5 w-full">
      <section className="flex flex-col gap-5 w-full">
        <H3 className="w-full border-b">Edit</H3>
        <div className="w-full max-w-[500px]">
          <Form
            fnSubmit={async (data) => {
              await updateBox(aCashRegister?.uuid, data.name);
              refresh();
              refreshBoxes();
            }}
            inputs={[
              {
                label: 'Name',
                placeholder: 'Enter a precise and descriptive name',
                register: 'name',
                default_message: 'Enter name cash register',
                value: aCashRegister?.name ?? '',
                required: true,
                options: {
                  required: {
                    value: true,
                    message: 'Name is required',
                  },
                  maxLength: {
                    value: 25,
                    message: `The maximum character is 25`,
                  },
                  pattern: {
                    value: /^(?!\s*$).+/,
                    message: 'The string must not be all whitespace.',
                  },
                },
              },
            ]}
            button_submit={{
              text: 'Save Changes',
              variant: 'secondary',
            }}
          />
        </div>
      </section>
      <section className="flex flex-col gap-5 w-full">
        <H3 className="w-full border-b text-red-500">Delete Inventory</H3>
        <div className="flex flex-col gap-2">
          <p className="text-sm w-full max-w-[800px] text-muted-foreground">
            This action is not reversible. The information on this cash register, sales reports, cash register closings,
            invoice history, products sold and the link to assigned inventories will be permanently deleted.
          </p>
          <Button
            disabled={isDeletingBox}
            onClick={async () => {
              await deleteBox(aCashRegister?.uuid);
              refreshBoxes();
              push(`/${lang}/box?tap=boxes`);
            }}
            className="w-fit flex gap-1"
            variant="destructive"
          >
            {isDeletingBox && <Loader className="icon animate-spin" />}
            Delete This Cash Register
          </Button>
        </div>
      </section>
    </article>
  );
}

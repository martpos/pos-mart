'use client';

import { Button, DialogForm } from '@/components';
import { useCashRegistersStore, useCreateCashRegisterStore } from '@/store/cash-registers';

export function ButtonCreateBox() {
  const { createCashRegister } = useCreateCashRegisterStore();
  const { refreshCashRegisters } = useCashRegistersStore();

  return (
    <DialogForm
      dialog={{
        trigger: (
          <Button size="lg" className="w-full md:w-fit justify-center">
            Create Box
          </Button>
        ),

        title: 'Create Cash Register',
        description: 'Manage sales with a cash register',
        buttons: {
          success: 'Create',
        },
      }}
      form={{
        async handleSubmit(data) {
          await createCashRegister({
            name: data.name,
          });
          refreshCashRegisters();
        },
        inputs: [
          {
            label: 'Name Box',
            placeholder: 'Box 1',
            register: 'name',
            default_message: 'Please type name to create box.',
            options: {
              required: {
                value: true,
                message: 'Name box is required',
              },
            },
          },
        ],
      }}
    />
  );
}

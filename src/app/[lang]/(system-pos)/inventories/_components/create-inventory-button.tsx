'use client';

import { Button, DialogForm } from '@/components';
import { useInventoryActions } from '@/hooks';
import { useInventoriesStore } from '@/store';

export function CreateInventoryButton() {
  const { createInventory } = useInventoryActions();
  const { refreshInventories } = useInventoriesStore();

  return (
    <DialogForm
      dialog={{
        trigger: (
          <Button size="lg" className="w-full md:w-fit justify-center">
            Create Inventory
          </Button>
        ),
        description: 'Create, manage and edit your inventory',
        title: 'Create Inventory',
        buttons: {
          success: 'Create',
        },
      }}
      form={{
        inputs: [
          {
            label: 'Name',
            placeholder: 'Enter name inventory',
            register: 'name',
            options: {
              required: {
                value: true,
                message: 'Name is required',
              },
              minLength: {
                value: 5,
                message: `The min character is 5`,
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
        ],
        async handleSubmit(data) {
          await createInventory(
            {
              name: data.name,
              description: '',
            },
            () => {
              refreshInventories();
            },
          );
        },
      }}
    />
  );
}

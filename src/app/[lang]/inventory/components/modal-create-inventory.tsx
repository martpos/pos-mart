import { useInventories, useInventoryActions } from '@/hooks';
import { DialogForm } from '@/components/dialog-form';
import { Button } from '@/components';

export function ModalCreateInventory() {
  const { createInventory } = useInventoryActions();
  const { refreshInventories } = useInventories();

  return (
    <DialogForm
      dialog={{
        trigger: <Button>New Inventory</Button>,
        title: 'New Inventory',
        description: 'A new inventory can help you store new products, have better order and expand your possibilities',
        buttons: {
          closed: 'Close',
          success: 'Create Inventory',
        },
      }}
      form={{
        inputs: [
          {
            label: 'Name',
            placeholder: 'Enter a precise and descriptive name',
            register: 'name',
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
          {
            label: 'Description',
            placeholder: 'Brief description of your inventory',
            register: 'description',
            required: false,
            options: {
              maxLength: {
                value: 82,
                message: `The maximum character is 82`,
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
              description: data.description,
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

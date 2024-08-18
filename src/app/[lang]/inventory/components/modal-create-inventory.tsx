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
        buttons: {
          closed: 'Cancel',
          success: 'Create',
        },
      }}
      form={{
        inputs: [
          {
            label: 'Name',
            placeholder: 'Enter name inventory',
            register: 'name',
            default_message: 'Name is required',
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

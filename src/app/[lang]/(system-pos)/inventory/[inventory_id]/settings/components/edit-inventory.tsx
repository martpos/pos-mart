'use client';

import { Form, H3 } from '@/components';
import { useInventories, useInventory, useInventoryActions } from '@/hooks';

export function EditInventory() {
  const { inventory, refreshInventoryData } = useInventory();
  const { editInventory } = useInventoryActions();
  const { refreshInventories } = useInventories();

  return (
    <section className="flex max-w-[500px] flex-col gap-5 w-full">
      <H3 className="w-full border-b">Edit</H3>
      <Form
        fnSubmit={async (data) => {
          await editInventory({
            name: data.name,
            description: data.description,
          });
          refreshInventories();
          refreshInventoryData();
        }}
        inputs={[
          {
            label: 'Name',
            placeholder: 'Enter a precise and descriptive name',
            register: 'name',
            default_message: 'Place a name that adds value to your inventory.',
            value: inventory?.name,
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
            default_message: 'A good description can help you give a better context to the content of your inventory.',
            value: inventory?.description,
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
        ]}
        button_submit={{
          text: 'Save Changes',
          variant: 'secondary',
          cn: 'border',
        }}
      />
    </section>
  );
}

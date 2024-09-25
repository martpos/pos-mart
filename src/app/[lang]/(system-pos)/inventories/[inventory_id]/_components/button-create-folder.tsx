'use client';

import { Button, DialogForm } from '@/components';
import { createFolderService } from '@/services';
import { useRouter } from 'next/navigation';

export function ButtonCreateFolder({ inventory_id }: { inventory_id: string }) {
  const { refresh } = useRouter();

  return (
    <DialogForm
      dialog={{
        trigger: (
          <Button size="lg" className="w-fit justify-center">
            Create Folder
          </Button>
        ),
        description: 'Create and organize your products in folders',
        title: 'Create Folder',
        buttons: {
          success: 'Create',
        },
      }}
      form={{
        inputs: [
          {
            label: 'Name',
            placeholder: 'Enter name folder',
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
          await createFolderService({
            name: data.name,
            inventory_id,
            description: '',
          });
          refresh();
        },
      }}
    />
  );
}

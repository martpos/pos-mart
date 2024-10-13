'use client';

import { DialogForm } from '@/components';
import { updateFolderService } from '@/services';
import { Pen } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function ButtonEditFolder({
  inventory_id,
  folder_id,
  name_folder,
}: {
  inventory_id: string;
  folder_id: string;
  name_folder: string;
}) {
  const { refresh } = useRouter();

  return (
    <DialogForm
      dialog={{
        trigger: (
          <div className="relative gap-1 cursor-pointer flex hover:bg-accent select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50">
            <Pen className="w-4" />
            Edit Folder
          </div>
        ),
        description: 'Edit Folder name',
        title: 'Edit Folder',
        buttons: {
          success: 'Save',
        },
      }}
      form={{
        inputs: [
          {
            label: 'Name',
            placeholder: 'Enter name folder',
            register: 'name',
            value: name_folder,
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
          await updateFolderService({
            name: data.name,
            folder_id,
            inventory_id,
            description: '',
          });
          refresh();
        },
      }}
    />
  );
}

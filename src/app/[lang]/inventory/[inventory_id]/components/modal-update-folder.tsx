import { Button } from '@/components';
import { DialogForm } from '@/components/dialog-form';
import { useFolder, useInventory } from '@/contexts';
import { useFolderCUD } from '@/contexts/folder/folder-actions-provider';
import { cn } from '@/models';

export function ModalUpdateFolder({
  children = (
    <Button variant="outline" className="w-full">
      Create Folder
    </Button>
  ),
}: cn) {
  const { updateFolder } = useFolderCUD();
  const { inventory } = useInventory();
  const { folder } = useFolder();

  return (
    <DialogForm
      dialog={{
        trigger: children,
        title: folder?.name,
        description: 'Update the information in this folder',
        buttons: {
          closed: 'Close',
          success: 'Save changes',
        },
      }}
      form={{
        inputs: [
          {
            label: 'Name',
            placeholder: 'Enter a precise and descriptive name',
            register: 'name',
            required: true,
            value: folder?.name,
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
          },
          {
            label: 'Description',
            placeholder: 'Brief description of your folder',
            register: 'description',
            required: false,
            value: folder?.description,
            options: {
              maxLength: {
                value: 82,
                message: `The maximum character is 82`,
              },
            },
          },
        ],
        async handleSubmit(data) {
          await updateFolder({
            name: data.name,
            description: data.description,
            inventory_id: inventory?.uuid!,
            folder_id: folder?.uuid!,
          });
        },
      }}
    />
  );
}

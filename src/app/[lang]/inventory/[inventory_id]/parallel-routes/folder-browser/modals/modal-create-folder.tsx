import { DialogForm } from '@/components/dialog-form';
import { Button } from '@/components';
import { cn } from '@/models';
import { inputsFolder } from '../data';
import { useFolderActions, useInventory } from '@/hooks';

export function ModalCreateFolder({
  children = (
    <Button variant="outline" className="w-full">
      Create Folder
    </Button>
  ),
}: cn) {
  const { createFolder } = useFolderActions();
  const { inventory } = useInventory();

  return (
    <DialogForm
      dialog={{
        trigger: children,
        title: 'Create Folder',
        description: 'The folders will help you better organize your products by sections, be creative!',
        buttons: {
          closed: 'Close',
          success: 'Create Folder',
        },
      }}
      form={{
        inputs: inputsFolder,
        async handleSubmit(data) {
          await createFolder(data.name, inventory?.uuid!, data.description);
        },
      }}
    />
  );
}

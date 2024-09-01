import { Button, DialogForm } from '@/components';
import { cn } from '@/models';
import { useBoxStore } from '@/store';
import { useBoxesStore } from '@/store/boxes/boxes-store';

export function ModalCreateBox({
  children = (
    <Button variant="outline" className="w-full">
      Create Folder
    </Button>
  ),
}: cn) {
  const { refreshBoxes } = useBoxesStore();
  const { createBox } = useBoxStore();

  return (
    <DialogForm
      dialog={{
        trigger: children,
        title: 'Create Box',
        buttons: {
          closed: 'Cancel',
          success: 'Create',
        },
      }}
      form={{
        inputs: [
          {
            label: 'Name',
            placeholder: 'Enter name box',
            register: 'name',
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
            default_message: 'Name is required',
          },
        ],
        async handleSubmit(data) {
          createBox(data.name);
          refreshBoxes();
        },
      }}
    />
  );
}

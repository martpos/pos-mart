import { Button, DialogForm } from '@/components';
import { useCashRegisters } from '@/contexts/cash-registers/cash-registers';
import { cn } from '@/models';
import { createCashRegistersService } from '@/services';

export function ModalCreateBox({
  children = (
    <Button variant="outline" className="w-full">
      Create Folder
    </Button>
  ),
}: cn) {
  const { refreshBoxes } = useCashRegisters();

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
          createCashRegistersService(data.name);
          refreshBoxes();
        },
      }}
    />
  );
}

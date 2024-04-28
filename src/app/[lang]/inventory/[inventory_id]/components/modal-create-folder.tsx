import { useInventoryFolders } from "@/contexts";
import { DialogForm } from "@/components/dialog-form";
import { Button } from "@/components";
import { cn } from "@/models";

export function ModalCreateFolder({
  children = (
    <Button
      variant="outline"
      className="w-full rounded-none rounded-tr-md rounded-br-md shadow-none"
    >
      Create Folder
    </Button>
  ),
}: cn) {
  const { createFolderInInventory } = useInventoryFolders();

  return (
    <DialogForm
      dialog={{
        trigger: children,
        title: "Create Folder",
        description:
          "The folders will help you better organize your products by sections, be creative!",
        buttons: {
          closed: "Close",
          success: "Create Folder",
        },
      }}
      form={{
        inputs: [
          {
            label: "Name",
            placeholder: "Enter a precise and descriptive name",
            register: "name",
            required: true,
            options: {
              required: {
                value: true,
                message: "Name is required",
              },
              maxLength: {
                value: 25,
                message: `The maximum character is 25`,
              },
            },
          },
          {
            label: "Description",
            placeholder: "Brief description of your folder",
            register: "description",
            required: false,
            options: {
              maxLength: {
                value: 82,
                message: `The maximum character is 82`,
              },
            },
          },
        ],
        async handleSubmit(data) {
          await createFolderInInventory(data.name, data.description);
        },
      }}
    />
  );
}

import { Button } from "@/components";
import { DialogForm } from "@/components/dialog-form";
import { cn } from "@/models";

export function ModalCreateProduct({
  children = (
    <Button
      variant="outline"
      className="w-full rounded-none rounded-tr-md rounded-br-md shadow-none"
    >
      Create Product
    </Button>
  ),
}: cn) {
  return (
    <DialogForm
      dialog={{
        trigger: children,
        title: "Create Product",
        buttons: {
          closed: "Close",
          success: "Create Product",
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
          {
            label: "Code",
            placeholder: "Bar code of product",
            register: "code",
            required: false,
          },
          {
            label: "Initial Cost",
            placeholder: "Initial Cost of product",
            register: "initial_cost",
            required: false,
          },
          {
            label: "Base Price",
            placeholder: "Base Price of product",
            register: "base_price",
            required: false,
          },
          {
            label: "Final Price",
            placeholder: "Final Price of product",
            register: "final_price",
            required: false,
          },
          {
            label: "Quantity Available",
            placeholder: "Quantity Available of product",
            register: "quantity_available",
            required: false,
          },
        ],
        async handleSubmit(data) {},
      }}
    ></DialogForm>
  );
}

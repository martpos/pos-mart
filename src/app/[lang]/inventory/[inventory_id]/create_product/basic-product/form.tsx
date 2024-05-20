"use client";

import { Form } from "@/components";
import { useFolder, useInventory } from "@/contexts";
import { useBasicProductsCUD } from "@/contexts/basic-product/basic-product-cud";
import { useParams, useRouter } from "next/navigation";

export function FormCreateBasicProduct() {
  const { createBasicProduct } = useBasicProductsCUD();
  const { inventory } = useInventory();
  const { folder } = useFolder();
  const { push } = useRouter();
  const { lang, inventory_id }: { lang: string; inventory_id: string } =
    useParams();

  return (
    <Form
      button_submit={{
        text: "Create Product",
      }}
      config={{
        reset_form_on_submission: true,
      }}
      fnSubmit={async (data) => {
        if (folder && inventory) {
          await createBasicProduct({
            name: data.name,
            price: data.price,
            folder_id: folder.uuid,
            inventory_id: inventory.uuid,
          });
          push(`/${lang}/inventory/${inventory_id}`);
        }
      }}
      inputs={[
        {
          label: "Name",
          register: "name",
          default_message: "Name of basic product",
          required: true,
          placeholder: "Short",
          options: {
            required: {
              value: true,
              message: "Please enter a name",
            },
            maxLength: {
              value: 80,
              message: "The maximum number of characters for the name is 80",
            },
          },
        },
        {
          label: "Price",
          register: "price",
          default_message: "Price of basic product",
          required: true,
          placeholder: "10",
          type: "number",

          options: {
            required: {
              value: true,
              message: "Please enter a price",
            },
          },
        },
        {
          label: "Amount",
          register: "amount",
          default_message: "Amount of basic product",
          required: false,
          placeholder: "Coming soon",
          type: "number",
          disabled: true,
        },
      ]}
    />
  );
}

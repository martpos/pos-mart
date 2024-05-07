"use client";

import { Render } from "@/components";
import { useOpenFolder } from "../../context/seleted-folder";
import { useFolder } from "@/contexts";

export function DescriptionHeaderCreateProduct() {
  const { isOpen } = useOpenFolder();
  const { folder, dataFolder } = useFolder();
  let isErrors = dataFolder?.code === 401 || dataFolder?.code === 404;

  return (
    <p className="text-neutral-500">
      <Render condition={isOpen}>
        <Render condition={!isErrors}>
          Create a product of your preference or that fits your business or type
          of product, the created product will be saved in the{" "}
          <span className="font-semibold"> {folder?.name}</span> folder
        </Render>
      </Render>
      <Render condition={!isOpen}>
        To create a product you must select a folder where you want to save it
      </Render>
      <Render condition={isErrors}>
        To create a product you must select a folder where you want to save it
      </Render>
    </p>
  );
}

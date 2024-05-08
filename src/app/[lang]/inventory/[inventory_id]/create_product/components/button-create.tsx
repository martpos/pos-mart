"use client";

import { Button, Render } from "@/components";
import { useOpenFolder } from "../../context/seleted-folder";
import { useFolder } from "@/contexts";

export function ButtonCreate() {
  const { isOpen } = useOpenFolder();
  const { dataFolder } = useFolder();
  let isErrors = dataFolder?.code === 401 || dataFolder?.code === 404;

  return (
    <Render condition={isOpen}>
      <Render condition={!isErrors}>
        <Button className="shadow-none" variant="outline">
          Create
        </Button>
      </Render>
    </Render>
  );
}

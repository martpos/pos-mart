"use client";

import { Render } from "@/components";
import { useFolder } from "@/contexts";
import { useOpenFolder } from "../../context/seleted-folder";

export function SelectFolderButton() {
  const { isOpen } = useOpenFolder();
  const { dataFolder } = useFolder();
  let isErrors = dataFolder?.code === 401 || dataFolder?.code === 404;

  return (
    <>
      <Render condition={!isOpen}>
        <div className="md:w-[500px] lg:w-[700px]">{}</div>{" "}
      </Render>
      <Render condition={isErrors}>
        <div className="md:w-[500px] lg:w-[700px]">{}</div>{" "}
      </Render>
    </>
  );
}

"use client";

import { Button, Render } from "@/components";
import React from "react";
import { useOpenFolder } from "../../context/seleted-folder";
import { useFolder } from "@/contexts";
import { ModalFolders } from "../../components/modal-folders";
import { DrawerFolders } from "../../components/selected-folder/breadcrumb-inventory";

export function SelectFolderButton() {
  const { isOpen } = useOpenFolder();
  const { dataFolder } = useFolder();
  let isErrors = dataFolder?.code === 401 || dataFolder?.code === 404;

  const buttonSelectFolder = (
    <Button variant="secondary" className="border shadow-none w-full">
      Select a folder to create a product
    </Button>
  );

  const selectFolder = (
    <>
      <ModalFolders>{buttonSelectFolder}</ModalFolders>
      <DrawerFolders>{buttonSelectFolder}</DrawerFolders>
    </>
  );

  return (
    <>
      <Render condition={!isOpen}>
        <div className="md:w-[500px] lg:w-[700px]">{selectFolder}</div>{" "}
      </Render>
      <Render condition={isErrors}>
        <div className="md:w-[500px] lg:w-[700px]">{selectFolder}</div>{" "}
      </Render>
    </>
  );
}

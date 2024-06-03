'use client';

import { Render } from '@/components';
import { useOpenFolder, useFolder } from '@/hooks';

export function DescriptionHeaderCreateProduct() {
  const { isFolderOpen } = useOpenFolder();
  const { folder, folderData } = useFolder();
  let isErrors = folderData?.code === 401 || folderData?.code === 404;

  return (
    <p className="text-neutral-500">
      <Render condition={isFolderOpen}>
        <Render condition={!isErrors}>
          Create a product of your preference or that fits your business or type of product, the created product will be
          saved in the <span className="font-semibold"> {folder?.name}</span> folder
        </Render>
      </Render>
      <Render condition={!isFolderOpen}>To create a product you must select a folder where you want to save it</Render>
      <Render condition={isErrors}>To create a product you must select a folder where you want to save it</Render>
    </p>
  );
}

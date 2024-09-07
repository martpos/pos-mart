'use client';

import { Render } from '@/components';
import { useOpenFolder, useFolder } from '@/hooks';

export function SelectFolderButton() {
  const { isFolderOpen } = useOpenFolder();
  const { folderData } = useFolder();
  let isErrors = folderData?.code === 401 || folderData?.code === 404;

  return (
    <>
      <Render condition={!isFolderOpen}>
        <div className="md:w-[500px] lg:w-[700px]">{}</div>{' '}
      </Render>
      <Render condition={isErrors}>
        <div className="md:w-[500px] lg:w-[700px]">{}</div>{' '}
      </Render>
    </>
  );
}

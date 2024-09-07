'use client';

import { Button, Render } from '@/components';
import { ArrowRight, FolderIcon, Loader2 } from 'lucide-react';
import { useFolder, useOpenFolder } from '@/hooks';
import { motion } from 'framer-motion';

interface Props {
  uuid: string;
  name: string;
}

export function FolderCardList({ name, uuid }: Props) {
  const { closeFolder, openFolder, openFolderId, isFolderOpen } = useOpenFolder();
  const { folder } = useFolder();

  const haddleOpenFolder = (uuid: string) => {
    if (folder === undefined) return;
    if (openFolderId === uuid) {
      if (isFolderOpen) closeFolder();
      else openFolder(uuid);
      return;
    }
    openFolder(uuid);
  };

  return (
    <Button
      onClick={() => haddleOpenFolder(uuid)}
      variant={'ghost'}
      className="flex items-center px-2 justify-start gap-1"
    >
      <Render
        condition={openFolderId === uuid}
        failed={
          <FolderIcon className="icon fill-yellow-500/50 text-yellow-500 dark:text-yellow-300 dark:fill-yellow-500" />
        }
      >
        <Render condition={folder !== undefined} failed={<Loader2 className="icon animate-spin" />}>
          <motion.span initial={{ x: -10, opacity: 0, scale: 0 }} animate={{ x: 0, opacity: 1, scale: 1 }}>
            <ArrowRight className="icon" />
          </motion.span>
        </Render>
      </Render>
      <span className="w-[250px] text-start overflow-hidden text-ellipsis">{name}</span>
    </Button>
  );
}

import { Button, Render } from "@/components";
import { ArrowRight, FolderIcon, Loader2 } from "lucide-react";
import { useOpenFolder } from "../../context/seleted-folder";
import { useFolder } from "@/contexts";
import { motion } from "framer-motion";

interface Props {
  uuid: string;
  name: string;
}

export function Folder({ name, uuid }: Props) {
  const { closeAFolder, isOpen, openAFolder, openFolder } = useOpenFolder();
  const { folder } = useFolder();
  return (
    <Button
      onClick={() => {
        if (folder === undefined) return;
        if (openFolder === uuid) {
          if (isOpen) closeAFolder();
          else openAFolder(uuid);
          return;
        }
        openAFolder(uuid);
      }}
      variant={"ghost"}
      className="flex items-center px-2 justify-start gap-1"
    >
      <Render
        condition={openFolder === uuid}
        failed={
          <FolderIcon className="icon fill-yellow-500/50 text-yellow-500 dark:text-yellow-300 dark:fill-yellow-500" />
        }
      >
        <Render
          condition={folder !== undefined}
          failed={<Loader2 className="icon animate-spin" />}
        >
          <motion.span
            initial={{ x: -10, opacity: 0, scale: 0 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
          >
            <ArrowRight className="icon" />
          </motion.span>
        </Render>
      </Render>
      <span className="w-[250px] text-start overflow-hidden text-ellipsis">
        {name}
      </span>
    </Button>
  );
}

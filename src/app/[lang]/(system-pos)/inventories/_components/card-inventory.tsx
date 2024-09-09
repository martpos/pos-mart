import { TimeAgo } from '@/components';
import { Box } from 'lucide-react';

interface Props {
  name: string;
  uuid: string;
  createdAt: string;
}

export function CardInventory({ name, uuid, createdAt }: Props) {
  return (
    <div className="flex max-xl:w-full w-[386px] cursor-pointer flex-col dark:bg-card bg-accent border-[1.5px] max-md:active:border-foreground/30 md:hover:border-foreground/30 transition-colors overflow-hidden rounded-md">
      <div className="flex flex-col gap-3 bg-background text-sm justify-between w-full p-4">
        <div className="flex gap-2 items-center">
          <div className="w-10 h-10 rounded-md flex items-center justify-center border dark:bg-card bg-accent">
            <Box className="w-4 h-4 stroke-1" />
          </div>
          <div>
            <p className="font-bold text-current">{name}</p>
            <span className="text-[#888]/90">Inventory</span>
          </div>
        </div>
        <div>
          <p className="font-semibold text-[#888]">ID</p>
          <span className="text-[#888]/90">{uuid}</span>
        </div>
        <div>
          <span className="text-[#888]/90">
            Created <TimeAgo dateString={createdAt} /> ago
          </span>
        </div>
      </div>
    </div>
  );
}

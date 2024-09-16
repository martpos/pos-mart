import { Skeleton, TimeAgo } from '@/components';
import clsx from 'clsx';
import { Folder } from 'lucide-react';
import Link from 'next/link';

export function FolderSkeleton() {
  return (
    <div className="flex rounded-md p-2 w-full justify-between h-[55px] items-center">
      <div className="flex gap-1 items-center">
        <Skeleton className="w-10 h-10 rounded-md" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-3 w-32" />
        </div>
      </div>
      <Skeleton className="h-4 w-20" />
    </div>
  );
}

export function CardFolder({
  name,
  createdAt,
  uuid,
  className,
  lang,
  inventory_id,
}: {
  name: string;
  uuid: string;
  createdAt: string;
  className?: string;
  lang: string;
  inventory_id: string;
}) {
  return (
    <Link
      href={`/${lang}/inventories/${inventory_id}/${uuid}#tap`}
      className={clsx(
        'flex cursor-pointer dark:bg-card bg-accent group px-3 p-2 w-full overflow-hidden text-ellipsis justify-between h-[55px] items-center',
        className,
      )}
    >
      <div className="flex relative left-0 delay-300 md:group-hover:left-2 transition-all gap-2 items-center">
        <Folder className="w-7 h-7 stroke-1 fill-yellow-500/90 text-yellow-500 " />
        <div className="text-sm flex flex-col gap-[-4px]">
          <p className="font-medium">{name}</p>
          <span className="text-muted-foreground text-xs whitespace-nowrap text-ellipsis w-full overflow-hidden">
            {uuid}
          </span>
        </div>
      </div>
      <span className="max-sm:hidden text-sm">
        <TimeAgo dateString={createdAt} /> ago
      </span>
    </Link>
  );
}

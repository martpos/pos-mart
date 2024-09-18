import { Button } from '@/components/ui/button';
import { ChevronLeft, Folder, FolderX } from 'lucide-react';
import Link from 'next/link';

export function NotFoundFolder({ lang, inventory_id }: { lang: string; inventory_id: string }) {
  return (
    <div className="flex flex-col items-center justify-center w-full dark:bg-card bg-accent border dark:border-muted/50 border-muted rounded-lg min-h-[50vh] gap-6">
      <div className="flex flex-col items-center justify-center w-full gap-3">
        <div className="relative">
          <Folder className="w-20 h-20 stroke-1 fill-yellow-500/90 text-yellow-500" />
          <FolderX className="w-8 h-8 absolute bottom-0 right-0 text-destructive" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-center">Folder Not Found</h3>
          <p className="text-center text-sm text-muted-foreground max-w-md">
            {"We couldn't find the folder you're looking for. It may have been moved, deleted, or never existed."}
          </p>
        </div>
      </div>
      <div className="flex gap-4">
        <Button asChild>
          <Link href={`/${lang}/inventories/${inventory_id}#tap`} className="flex items-center gap-2">
            <ChevronLeft className="w-4 h-4" />
            Back to Folders
          </Link>
        </Button>
      </div>
    </div>
  );
}

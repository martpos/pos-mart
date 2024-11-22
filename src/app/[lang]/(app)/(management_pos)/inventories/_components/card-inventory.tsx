'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Calendar, Info, ListChecks } from 'lucide-react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Inventory } from '@/models/services';
import { useFoldersStore, useInventoryStore } from '@/store';

export function CardInventory({ inventory }: { inventory: Inventory }) {
  const { lang }: { lang: string } = useParams();
  const { setInventory, last_inventory_id } = useInventoryStore();
  const { resetFolders } = useFoldersStore();

  return (
    <Card className="w-full flex flex-col">
      <CardHeader className="flex-grow-0">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg leading-5 line-clamp-2">{inventory.name}</CardTitle>
          <Badge
            translate="no"
            variant="outline"
            className="font-mono text-xs whitespace-nowrap ml-2"
          >
            ID: {inventory.mmid.slice(0, 5)}...
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="grid gap-4">
          <div className="flex items-start space-x-2 text-sm">
            <Info className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <span className="text-muted-foreground break-all text-sm line-clamp-2">
              {inventory.description || 'No Description'}
            </span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <Calendar className="h-4 w-4 flex-shrink-0" />
            <span className="text-muted-foreground">
              Created At {format(new Date(inventory.created_at), "d 'de' MMMM 'de' yyyy")}
            </span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <ListChecks className="h-4 w-4 flex-shrink-0" />
            <span className="text-muted-foreground">
              Last Updated: {format(new Date(inventory.updated_at), "d 'de' MMMM 'de' yyyy")}
            </span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="mt-auto">
        <Button asChild size="sm" className="w-full">
          <Link
            onClick={() => {
              if (last_inventory_id !== inventory.mmid) {
                resetFolders();
              }
              setInventory(inventory);
            }}
            href={`/${lang}/inventories/${inventory.mmid}`}
          >
            Manage
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

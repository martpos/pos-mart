'use client';

import { useInventoryStore } from '@/store';
import Link from 'next/link';
import { PackageX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useParams } from 'next/navigation';

export function MiddlewareProviderInventory({ children }: { children: React.ReactNode }) {
  const { dataInventory } = useInventoryStore();
  const { lang }: { lang: string } = useParams();

  if (dataInventory?.code === 404) {
    return (
      <div className="flex items-center justify-center h-[calc(100dvh-74px)]">
        <div className="max-w-md">
          <Card>
            <CardHeader className="text-center">
              <PackageX className="w-16 stroke-1 h-16 text-muted-foreground mx-auto mb-4" />
              <CardTitle className="text-3xl font-bold">404</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <h2 className="text-xl font-semibold">Inventory not found</h2>
              <p className="text-muted-foreground">
                The inventory you are looking for could not be found. It might have been removed or
                the URL is incorrect. Please verify the link or explore all inventories.
              </p>
            </CardContent>
            <CardFooter className="flex justify-center">
              <Button asChild>
                <Link href={`/${lang}/inventories`}>All Inventories</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    );
  }

  return children;
}

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search } from 'lucide-react';
import { HeaderFolder, TableProductsStandards } from './_components';
import { MiddlewareFolder } from './_components/middleware-folder';

export default function LayoutFolderID({ children }: { children: React.ReactNode }) {
  return (
    <MiddlewareFolder>
      <div className="space-y-3 w-full">
        <HeaderFolder />
        <div className="grid md:grid-cols-3 gap-3 md:gap-5 w-full">
          <Card className="w-full">
            <CardHeader className="p-3 space-y-0">
              <CardTitle className="text-sm font-medium leading-5 line-clamp-2">
                Products Standards
              </CardTitle>
              <CardDescription className="font-medium">0</CardDescription>
            </CardHeader>
          </Card>
          <Card className="w-full">
            <CardHeader className="p-3 space-y-0">
              <CardTitle className="text-sm flex justify-between font-medium leading-5 line-clamp-2">
                Products Bulk <Badge variant="secondary">Soon</Badge>
              </CardTitle>
              <CardDescription className="font-medium">0</CardDescription>
            </CardHeader>
          </Card>
          <Card className="w-full">
            <CardHeader className="p-3 space-y-0">
              <CardTitle className="text-sm font-medium leading-5 line-clamp-2">
                Products Box Unit <Badge variant="secondary">Soon</Badge>
              </CardTitle>
              <CardDescription className="font-medium">0</CardDescription>
            </CardHeader>
          </Card>
        </div>
        <div className="space-y-5 w-full">
          <div className="grid grid-cols-2 md:grid-cols-7 gap-3">
            <Select defaultValue="standards" value="standards">
              <SelectTrigger className="col-span-2 bg-card xl:col-span-1">
                <SelectValue placeholder="Product Types" />
              </SelectTrigger>
              <SelectContent align="start">
                <SelectGroup>
                  <SelectLabel>Product Types</SelectLabel>
                  <SelectItem value="standards">Standards</SelectItem>
                  <SelectItem disabled value="bulk">
                    Bulk
                  </SelectItem>
                  <SelectItem disabled value="box-unit">
                    Box Unit
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
            <div className="relative md:col-span-3  xl:col-span-5 w-full">
              <Search className="absolute w-5 h-5 left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <Input type="text" placeholder="Search..." className="pl-10 bg-card w-full" />
            </div>
            <Button className="flex gap-1 md:col-span-2 xl:col-span-1 items-center">
              Create Product
            </Button>
          </div>
          <TableProductsStandards />
        </div>
        {children}
      </div>
    </MiddlewareFolder>
  );
}

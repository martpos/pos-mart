import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FolderOpen, Pen, Plus, Search } from 'lucide-react';

export default function LayoutFolderID({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <Separator />
      <div className="flex gap-5 pt-2 justify-between">
        <div className="flex gap-1 ">
          <FolderOpen className="w-10 h-10  fill-yellow-500/80 text-yellow-500 stroke-1" />
          <div className="">
            <h4 className="mb-0 font-medium leading-none">Folder name</h4>
            <p>Open</p>
          </div>
        </div>
        <Button variant="ghost" size={'icon'}>
          <Pen />
        </Button>
      </div>
      <Tabs className="space-y-5" defaultValue="standards">
        <TabsList>
          <TabsTrigger value="standards">Standards</TabsTrigger>
          <TabsTrigger disabled value="bulk">
            Bulk
          </TabsTrigger>
          <TabsTrigger disabled value="unit-box">
            Unit Box
          </TabsTrigger>
        </TabsList>
        <div className="flex justify-between gap-5">
          <Card className="w-full">
            <CardHeader className="p-3 space-y-0">
              <CardTitle className="text-sm font-medium leading-5 line-clamp-2">
                Products Standards
              </CardTitle>
              <CardDescription className="font-medium">0</CardDescription>
            </CardHeader>
          </Card>
          <Card className="w-full opacity-50">
            <CardHeader className="p-3 space-y-0">
              <CardTitle className="text-sm flex justify-between font-medium leading-5 line-clamp-2">
                Products Bulk <Badge variant="secondary">Soon</Badge>
              </CardTitle>
              <CardDescription className="font-medium">0</CardDescription>
            </CardHeader>
          </Card>
          <Card className="w-full opacity-50">
            <CardHeader className="p-3 space-y-0">
              <CardTitle className="text-sm font-medium leading-5 line-clamp-2">
                Products Box Unit <Badge variant="secondary">Soon</Badge>
              </CardTitle>
              <CardDescription className="font-medium">0</CardDescription>
            </CardHeader>
          </Card>
        </div>
        <TabsContent value="standards">
          <div className="space-y-5 w-full">
            <div className="flex gap-5 items-center justify-between">
              <div className="relative w-full">
                <Search className="absolute w-5 h-5 left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input type="text" placeholder="Search..." className="pl-10 w-full" />
              </div>
              <Button className="flex gap-1 items-center">
                <Plus />
                Create Product
              </Button>
            </div>
            <Card className="w-full h-[300px]">
              <CardContent className="flex p-0 items-center justify-center text-sm w-full h-full text-muted-foreground">
                No Prodcuts Standard
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
      {children}
    </div>
  );
}

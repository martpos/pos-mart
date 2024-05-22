import { Button, InputSearch, ScrollArea, ScrollBar } from "@/components";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useManyBasicProductsFolder } from "@/contexts";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { BasicProductsRender } from "./basic-products-render";

export function BarFolder() {
  const { lang, inventory_id }: { lang: string; inventory_id: string } =
    useParams();
  const { basicProducts } = useManyBasicProductsFolder();

  return (
    <nav className="flex flex-col gap-3">
      <div className="flex gap-2">
        <InputSearch placeholder="Search Product" />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className="flex w-fit gap-2 justify-between">
              <span>Create Product</span>
              <ChevronDown className="icon" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem asChild className="bg-muted">
              <Link
                className="cursor-pointer"
                href={`/${lang}/inventory/${inventory_id}/create_product`}
              >
                View All Options
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild className="cursor-pointer">
              <Link
                className="cursor-pointer"
                href={`/${lang}/inventory/${inventory_id}/create_product/basic-product`}
              >
                Basic
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem disabled>Box unit</DropdownMenuItem>
            <DropdownMenuItem disabled>Unit variants</DropdownMenuItem>
            <DropdownMenuItem disabled>Bulk</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <Tabs defaultValue="basic-products">
        <ScrollArea>
          <TabsList>
            <TabsTrigger
              className="shadow-none data-[state=active]:shadow-none rounded-sm"
              value="basic-products"
            >
              Basic {basicProducts?.totalDocs ?? 0}
            </TabsTrigger>
            <TabsTrigger
              className="shadow-none data-[state=active]:shadow-none rounded-sm"
              value="product-box-unit"
              disabled
            >
              Box unit 0
            </TabsTrigger>
            <TabsTrigger
              className="shadow-none data-[state=active]:shadow-none rounded-sm"
              value="product-unit-with-variants"
              disabled
            >
              Unit variants 0
            </TabsTrigger>
            <TabsTrigger
              className="shadow-none data-[state=active]:shadow-none rounded-sm"
              value="bulk-product"
              disabled
            >
              Bulk 0
            </TabsTrigger>
          </TabsList>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
        <TabsContent className="w-full pt-1 max-md:pb-3" value="basic-products">
          <BasicProductsRender />
        </TabsContent>
      </Tabs>
    </nav>
  );
}

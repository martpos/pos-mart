import Link from "next/link";
import { Button, InputSearch, ScrollArea, ScrollBar } from "@/components";
import { useParams } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BasicProductsRender } from "./basic-products-render";

export function BarFolder() {
  const { lang, inventory_id }: { lang: string; inventory_id: string } =
    useParams();

  return (
    <nav className="flex flex-col gap-2">
      <div className="flex gap-2">
        <InputSearch placeholder="Search Product" />
        <Button asChild className="border" variant="secondary">
          <Link href={`/${lang}/inventory/${inventory_id}/create_product`}>
            Create Product
          </Link>
        </Button>
      </div>
      <Tabs defaultValue="basic-products">
        <ScrollArea>
          <TabsList>
            {/* <TabsTrigger className="shadow-none rounded-sm" value="all">
              All
            </TabsTrigger> */}
            <TabsTrigger
              className="shadow-none rounded-sm"
              value="basic-products"
            >
              Basic Products
            </TabsTrigger>
            {/* <TabsTrigger
              className="shadow-none rounded-sm"
              value="product-box-unit"
            >
              Product box/unit
            </TabsTrigger>
            <TabsTrigger
              className="shadow-none rounded-sm"
              value="product-unit-with-variants"
            >
              Product unit with variants
            </TabsTrigger>
            <TabsTrigger
              className="shadow-none rounded-sm"
              value="bulk-product"
            >
              Bulk product
            </TabsTrigger> */}
          </TabsList>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
        <TabsContent value="basic-products">
          <BasicProductsRender />
        </TabsContent>
      </Tabs>
    </nav>
  );
}

import Link from "next/link";
import { Button, InputSearch, ScrollArea, ScrollBar } from "@/components";
import { useParams } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BasicProductsRender } from "./basic-products-render";
import { useManyBasicProductsFolder } from "@/contexts";

export function BarFolder() {
  const { lang, inventory_id }: { lang: string; inventory_id: string } =
    useParams();
  const { basicProducts } = useManyBasicProductsFolder();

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
          <TabsList className="border">
            <TabsTrigger
              className="shadow-none rounded-sm"
              value="basic-products"
            >
              Basic {basicProducts?.totalDocs ?? 0}
            </TabsTrigger>
            <TabsTrigger
              className="shadow-none rounded-sm"
              value="product-box-unit"
              disabled
            >
              Box unit 0
            </TabsTrigger>
            <TabsTrigger
              className="shadow-none rounded-sm"
              value="product-unit-with-variants"
              disabled
            >
              Unit variants 0
            </TabsTrigger>
            <TabsTrigger
              className="shadow-none rounded-sm"
              value="bulk-product"
              disabled
            >
              Bulk 0
            </TabsTrigger>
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

import Link from "next/link";
import { ProductsTable } from "./ProductsTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useParams, useRouter } from "next/navigation";
import { RefreshCcw } from "lucide-react";
import { TypeProduct, TypeFetchProducts } from "@/types/product";
import { useProduct } from "@/hooks";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface Props {
  products: TypeProduct[] | undefined;
  dataProducts: TypeFetchProducts | undefined;
}

export function Products({ dataProducts, products }: Props) {
  const params: any = useParams();
  const { push } = useRouter();
  const { refreshProducts } = useProduct();
  const page = dataProducts?.page ?? 1;

  const nextPage = () => {
    const count = page + 1;
    push(
      `/inventory/${params.inventory_id}/folder/${params.folder_id}/${count}`
    );
  };
  const backPage = () => {
    const count = page - 1;
    push(
      `/inventory/${params.inventory_id}/folder/${params.folder_id}/${count}`
    );
  };

  return (
    <div className="p-3 w-full">
      <div className="w-full py-3 flex justify-between items-center gap-3">
        <Input placeholder="Filter Products..." />

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button onClick={refreshProducts} variant="outline" size="icon">
                <RefreshCcw className="text-neutral-500 dark:text-neutral-300" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Refresh Products</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        <Button asChild>
          <Link
            href={`/inventory/${params.inventory_id}/folder/${params.folder_id}/product/new`}
          >
            Create Product
          </Link>
        </Button>
      </div>
      <div className="h-[665px]">
        <ProductsTable products={products} />
      </div>
      <div className="h-[50px] items-center p-3 flex justify-between">
        <p className="text-neutral-500 text-sm">
          Page {dataProducts?.page} of {dataProducts?.totalPages}
        </p>
        <div className="flex gap-3 h-full items-center">
          <Button
            onClick={backPage}
            disabled={dataProducts?.page === 1}
            variant="outline"
            size="sm"
          >
            Back
          </Button>
          <Button
            disabled={dataProducts?.page! >= dataProducts?.totalPages!}
            onClick={nextPage}
            variant="outline"
            size="sm"
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}

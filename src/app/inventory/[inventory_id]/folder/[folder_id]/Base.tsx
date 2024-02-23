import { ActionPanel } from "@/components/ActionPanel";
import { ComponentValidator } from "@/components/ComponentValidator";
import { Products } from "./products";
import { UnauthorizedInventory } from "@/components/Unauthorized";
import { FetchingInventoryById, GetAFolder, GetFolderProducts } from "@/hooks";
import { useParams } from "next/navigation";
import { Loading } from "./Loading";

export function Base() {
  const { dataProducts, products } = GetFolderProducts();
  const { inventory, dataInventory } = FetchingInventoryById();
  const { folder } = GetAFolder();
  const params: any = useParams();

  const Panel = (
    <ActionPanel
      title={`${folder?.name}`}
      description={`${
        folder?.description !== "" ? folder?.description : "No description"
      }`}
      keaworks={[
        { text: "Folder", variant: "default" },
        { text: `Page ${dataProducts?.page ?? "..."}` },
        { text: `Items this page ${dataProducts?.docs?.length ?? "..."}` },
        { text: `Total Products ${dataProducts?.totalDocs ?? "..."}` },
      ]}
      preferences={{
        buttonBack: {
          render: true,
          route: `/inventory/${params.inventory_id}`,
          text: `Back to ${inventory?.name ?? "..."}`,
        },
        buttonPrimary: {
          render: true,
          route: `/inventory/${params.inventory_id}/folder/${params.folder_id}/edit`,
          icon: "Pen",
        },
        iconTitle: {
          render: true,
          icon: "Folder",
          fill: true,
        },
        viewKeaworks: true,
      }}
    />
  );

  const ItemsProducts = (
    <Products dataProducts={dataProducts!} products={products} />
  );

  const Content = (
    <ComponentValidator
      condition={dataInventory?.status === 204}
      elementCheck={
        <>
          {Panel}
          {ItemsProducts}
        </>
      }
      elementFaild={<UnauthorizedInventory />}
    />
  );

  return (
    <ComponentValidator
      condition={dataInventory !== undefined}
      elementCheck={Content}
      elementFaild={<Loading />}
    />
  );
}

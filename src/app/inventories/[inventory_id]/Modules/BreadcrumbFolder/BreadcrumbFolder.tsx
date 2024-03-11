import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { TypeInventory } from "@/types";

interface BreadcrumbFolder {
  inventory: TypeInventory | undefined;
}

export function BreadcrumbFolder({ inventory }: BreadcrumbFolder) {
  return (
    <div className="px-3 pt-3">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/inventories">Inventories</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="scale-75" />
          <BreadcrumbItem>
            <BreadcrumbPage>Inventory {inventory?.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}

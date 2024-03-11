import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { HeaderNav } from "../../General";
import {
  Badges,
  BadgesSkeleton,
  BadgesType,
  InfoBox,
  Pagination,
  PaginationSkeleton,
} from "@/Patterns";
import { TypeInventory } from "@/types";
import { BreadcrumbFolder } from "..";
import { TypeFetchFolders } from "@/types/folder";
import { TypeFetchProducts } from "@/types/product";
import { AccountType } from "@/context/account/types";

interface PanelFolderProps {
  inventory: TypeInventory | undefined;
  dataProducts: TypeFetchProducts | undefined;
  dataFolders: TypeFetchFolders | undefined;
  refreshFolders: () => void;
  next: () => void;
  back: () => void;
  badges: BadgesType[];
  badgesFree: BadgesType[];
  account: AccountType;
}

interface PanelFolderOnLoadProps {
  inventory: TypeInventory | undefined;
  refreshFolders: () => void;
}

export function PanelFolder({
  inventory,
  refreshFolders,
  dataFolders,
  dataProducts,
  back,
  next,
  badges,
  badgesFree,
  account,
}: PanelFolderProps) {
  return (
    <div>
      <HeaderNav refreshFolders={refreshFolders} inventory={inventory} />
      <Badges badges={account?.suscription === "free" ? badgesFree : badges} />
      <Pagination
        page={dataFolders?.page}
        results={dataFolders?.docs?.length}
        back={{ disabled: (dataFolders?.page ?? 1) === 1, onClick: back }}
        next={{
          disabled: (dataFolders?.page! ?? 1) >= dataFolders?.totalPages!,
          onClick: next,
        }}
        refresh={refreshFolders}
      />
    </div>
  );
}

export function PanelFolderOnLoad({
  inventory,
  refreshFolders,
}: PanelFolderOnLoadProps) {
  return (
    <div>
      <HeaderNav refreshFolders={refreshFolders} inventory={inventory} />
      <BadgesSkeleton badges={1} />
      <PaginationSkeleton />
      <InfoBox loading>
        Searching your folders, this may take a while. please wait
      </InfoBox>
    </div>
  );
}

"use client";

import { useGetInventories, useAccount } from "@/hooks";
import { PanelInventory, PanelOnLoad, useValues } from "./Modules";
import {
  InventoriesTable,
  InventoriesTableOnLoad,
} from "./Modules/InventoriesTable";
import { Badges, InfoBox, Pagination } from "@/Patterns";
import { ComponentValidator } from "@/components/ComponentValidator";
import { motion } from "framer-motion";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";

export function Inventories() {
  const { dataInventory, refreshInventories } = useGetInventories();
  const { account } = useAccount();
  const { back, next, badges, badgesFree } = useValues();

  if (dataInventory === undefined || account === undefined) {
    return (
      <div className="flex flex-col pt-3">
        <PanelOnLoad />
        <ComponentValidator
          condition={dataInventory?.docs?.length !== 0}
          elementCheck={
            <InfoBox loading>
              Loading inventory, this may take a moment. please wait
            </InfoBox>
          }
          elementFaild={<InfoBox info>Without Inventories</InfoBox>}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col pt-3">
      <PanelInventory />
      <ComponentValidator
        condition={dataInventory?.docs?.length !== 0}
        elementCheck={
          <>
            <Badges
              badges={account?.suscription === "free" ? badgesFree : badges}
            />
            <Pagination
              page={dataInventory?.page ?? 0}
              results={dataInventory?.docs?.length ?? 0}
              refresh={refreshInventories}
              back={{
                disabled: (dataInventory?.page ?? 1) === 1,
                onClick: back,
              }}
              next={{
                disabled:
                  (dataInventory?.page! ?? 1) >= dataInventory?.totalPages!,
                onClick: next,
              }}
            />
            <InventoriesTable dataInventory={dataInventory} />
          </>
        }
        elementFaild={<InfoBox info>Without Inventories</InfoBox>}
      />
    </div>
  );
}

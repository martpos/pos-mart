/* eslint-disable react-hooks/exhaustive-deps */

"use client";
import {
  useAccount,
  useGetAInventory,
  useGetFoldersInventory,
  useGetInventoryProducts,
} from "@/hooks";
import { InfoBox } from "@/Patterns";
import { GettingInventory } from "./General";
import {
  FolderTable,
  PanelFolder,
  PanelFolderOnLoad,
  useValuesFolder,
} from "./Modules";

export function Inventory() {
  const { inventory, dataInventory } = useGetAInventory();
  const { dataFolders, refreshFolders } = useGetFoldersInventory();
  const { dataProducts } = useGetInventoryProducts();
  const { back, next, badges, badgesFree } = useValuesFolder({
    dataFolders,
    dataProducts,
  });
  const { account } = useAccount();

  if (dataInventory === undefined) {
    return <GettingInventory />;
  }

  if (dataFolders === undefined) {
    return (
      <PanelFolderOnLoad
        inventory={inventory}
        refreshFolders={refreshFolders}
      />
    );
  }

  return (
    <div>
      <PanelFolder
        account={account}
        badges={badges}
        badgesFree={badgesFree}
        inventory={inventory}
        refreshFolders={refreshFolders}
        dataFolders={dataFolders}
        dataProducts={dataProducts}
        back={back}
        next={next}
      />
      {dataFolders?.totalDocs === 0 && (
        <InfoBox error>
          You do not have any folders created in this inventory
        </InfoBox>
      )}
      {dataFolders.totalDocs !== 0 && dataFolders?.docs?.length === 0 && (
        <InfoBox error>No folders</InfoBox>
      )}
      <div className="px-3">
        <FolderTable dataFolders={dataFolders} />
      </div>
    </div>
  );
}

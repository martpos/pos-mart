/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { LayoutPage } from "@/components/LayoutPage";
import { useFolder, useInventory } from "@/hooks";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { SkeletonInventoryId } from "./Skeleton";
import { Inventory } from "./Inventory";
import { Folders } from "./Folders";
import { Products } from "./Products";
import { UnauthorizedInventory } from "@/components/Unauthorized";
import { TypeInventory, TypeFetchInventoryId } from "@/types";

export default function InventoryIdPage({ params }: any) {
  const [inventory, setInventory] = useState<TypeInventory>();
  const [dataInventory, setDataInventory] = useState<TypeFetchInventoryId>();
  const [folders, setFolders] = useState([]);
  const [loadingInventory, setLoadingInventory] = useState(true);

  const { getInventoryById } = useInventory();
  const { SearchInventoryFolders } = useFolder();
  const { data: session }: any = useSession();

  const loadingName = loadingInventory
    ? "Loading..."
    : inventory?.name === ""
    ? "No Name"
    : inventory?.name;

  const loadingDescription = loadingInventory
    ? "Loading..."
    : inventory?.description === ""
    ? "No Description"
    : inventory?.description;

  useEffect(() => {
    async function fetchInventoryId() {
      const inventory_id = params.inventory_id;
      const create_by = session?.user?._id ?? session?.user?.id;
      const data = await getInventoryById(inventory_id, create_by);
      setInventory(data.inventory);
      setDataInventory(data);
      setLoadingInventory(false);
    }

    async function fetchFolders() {
      const InventoryFolders = await SearchInventoryFolders(
        params.inventory_id,
        session?.user?._id ? session?.user?._id : session?.user?.id
      );
      setFolders(InventoryFolders.folders);
    }

    if (session?.user !== undefined) {
      fetchInventoryId();
      fetchFolders();
    }
  }, [session?.user?._id, session?.user?.id]);

  return (
    <LayoutPage>
      {inventory !== undefined && (
        <>
          {dataInventory?.status === 204 && (
            <Inventory
              panel_title={String(loadingName)}
              panel_description={String(loadingDescription)}
              count_folder={folders.length}
              params={params}
            >
              <Folders folders={folders} />
              <Products />
            </Inventory>
          )}
          {dataInventory?.status !== 204 && <UnauthorizedInventory />}
        </>
      )}
      {inventory === undefined && <SkeletonInventoryId />}
    </LayoutPage>
  );
}

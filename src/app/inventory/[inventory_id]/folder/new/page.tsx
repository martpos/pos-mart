/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { ActionPanel } from "@/components/ActionPanel";
import { LayoutPage } from "@/components/LayoutPage";
import { useParams } from "next/navigation";
import { FormNewFolder } from "./form";
import { useEffect, useState } from "react";
import { useInventory } from "@/hooks";
import { useSession } from "next-auth/react";
import { ActionPanelSmall } from "@/components/ActionPanel/ActionPanelSmall";

export default function NewFolder({ params }: any) {
  const { getInventoryById } = useInventory();
  const [inventory, setInventory] = useState<any>();
  const { data: session }: any = useSession();

  useEffect(() => {
    async function name() {
      const res = await getInventoryById(
        params.inventory_id,
        session?.user?._id ? session?.user?._id : session?.user?.id
      );
      setInventory(res.inventory);
    }
    if (session?.user !== undefined) {
      name();
    }
  }, [session?.user?._id, session?.user?.id]);

  return (
    <LayoutPage>
      <div className="flex-col flex gap-5">
        <ActionPanelSmall
          text="Create a new folder"
          route={`/inventory/${params.inventory_id}`}
        />
        <FormNewFolder />
      </div>
    </LayoutPage>
  );
}

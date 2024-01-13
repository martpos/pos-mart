/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { ActionPanel, ActionPanelSkeleton } from "@/components/ActionPanel";
import { LayoutPage } from "@/components/LayoutPage";
import { SectionDeleted } from "@/components/Sections";
import { Separator } from "@/components/ui/separator";
import { GetAFolder } from "@/hooks";
import { FormEditFolder } from "./form";

export default function Page({ params }: any) {
  const { folder } = GetAFolder();

  return (
    <LayoutPage>
      {folder !== undefined ? (
        <ActionPanel
          preferences={{
            buttonBack: {
              render: true,
              route: `/inventory/${params.inventory_id}/folder/${params.folder_id}`,
              text: `Back to ${folder?.name}`,
            },
            iconTitle: {
              render: true,
              icon: "Folder",
              fill: true,
            },
            viewKeaworks: true,
          }}
          title={`Edit the folder ${folder?.name}`}
          description="Edit the name and description of the folder according to your preferences and tastes."
          keaworks={[{ text: "Name" }, { text: "Description" }]}
        />
      ) : (
        <ActionPanelSkeleton />
      )}
      <FormEditFolder folder={folder} />
      <Separator />
      <SectionDeleted
        title=" Deleted Folder: This action is irreversible. By deleting this Folder,
        you will not You will be able to recover its content once it has been
        deleted."
        textButton="Delete Folder"
      />
    </LayoutPage>
  );
}

import { ActionPanel } from "@/components/ActionPanel";
import { keaworksPanelNotFount } from "./config";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function FolderNotFount({ inventory_id }: { inventory_id: string }) {
  return (
    <div>
      <ActionPanel
        title="Folder Not Found"
        description="I'm sorry, but the folder you are looking for does not exist."
        preferences={{
          buttonBack: {
            render: true,
            text: "My Folders",
            route: `/inventories/${inventory_id}`,
          },
          viewKeaworks: true,
        }}
        keaworks={keaworksPanelNotFount()}
      />
      <section className="w-full gap-3 flex items-center h-[60dvh] justify-center flex-col px-3">
        <h2 className="text-5xl font-bold">Error 404</h2>
        <p className="w-full max-w-[700px] text-center">
          The folder you are looking for does not exist. This may be because the
          URL is not spelled correctly or because the folder has never been
          created. I would recommend checking the URL and making sure you are
          using the correct address.
        </p>
        <div className="flex gap-3">
          <Button variant="secondary" asChild>
            <Link href="/inventories">Inventories</Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link href={`/inventories/${inventory_id}`}>Folders</Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link href={`/inventories/${inventory_id}/create_folder`}>
              Create Folder
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

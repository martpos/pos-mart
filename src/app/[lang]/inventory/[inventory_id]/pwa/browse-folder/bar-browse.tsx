import { Button, InputSearch, Render } from "@/components";
import { useSearchInventoryFolders } from "@/contexts";
import { Grid2X2, Rows3 } from "lucide-react";
import { useLayoutFolder } from "../../hooks";
import { ModalCreateFolder } from "../../components";

export function BarBrowse() {
  const { layoutFolder, switchLayoutFolder } = useLayoutFolder();
  const {
    searchInventoryFolders,
    setSearchValueInventoryFolders,
    clearSearchInventoryFolders,
  } = useSearchInventoryFolders();

  return (
    <nav className="flex gap-3">
      <ModalCreateFolder>
        <Button className="border md:hidden" variant="secondary">
          Create Folder
        </Button>
      </ModalCreateFolder>
      <InputSearch
        onSubmit={searchInventoryFolders}
        onChange={(search) => setSearchValueInventoryFolders(search)}
        clear={clearSearchInventoryFolders}
        name="input-search-folders"
        placeholder="Search for folders"
      />
      <Button
        onClick={switchLayoutFolder}
        className="px-[10px]"
        variant="outline"
      >
        <Render
          condition={layoutFolder === "grid"}
          failed={<Rows3 className="icon" />}
        >
          <Grid2X2 className="icon" />
        </Render>
      </Button>
    </nav>
  );
}

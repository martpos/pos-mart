import { EditInventory } from "./components/edit-inventory";
import { AssignmentsPrivacy } from "./components/assignments-&-privacy";
import { ExportData } from "./components/export-data";
import { DeleteInventory } from "./components/delete-inventory";
import { HeaderSettings } from "./components/header-settongs";

export default function SettingsInventoryPage() {
  return (
    <div className="w-full flex justify-center">
      <div className="w-full flex gap-2 items-start max-md:flex-col">
        <HeaderSettings />
        <article className="py-5 pb-10 flex flex-col gap-5 w-full">
          <EditInventory />
          <AssignmentsPrivacy />
          <ExportData />
          <DeleteInventory />
        </article>
      </div>
    </div>
  );
}

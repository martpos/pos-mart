import { FormNewInventory } from "./form";
import { LayoutPage } from "@/components/LayoutPage";
import { ActionPanelSmall } from "@/components/ActionPanel/ActionPanelSmall";

export default function NewInventory() {
  return (
    <LayoutPage>
      <ActionPanelSmall text="Create a new inventory" route="/inventory" />
      <span className="italic opacity-70 w-full px-3 py-3 text-sm">
        Required fields are marked with an asterisk (*).
      </span>
      <FormNewInventory />
    </LayoutPage>
  );
}

import { FormNewInventory } from "./form";
import { LayoutPage } from "@/components/LayoutPage";
import { ActionPanelSmall } from "@/components/ActionPanel/ActionPanelSmall";

export default function NewInventory() {
  return (
    <LayoutPage>
      <ActionPanelSmall text="Create a new inventory" route="/inventory" />
      <FormNewInventory />
    </LayoutPage>
  );
}

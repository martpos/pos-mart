import { CardDeleteInventory, CardEditInventory } from './_components';

export default function PageSettingsInventory() {
  return (
    <div className="space-y-5">
      <CardEditInventory />
      <CardDeleteInventory />
    </div>
  );
}

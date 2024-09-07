import { ActionsInventory, HeaderInventory, RecentActivityInventory } from './components';

export function ParallelInventorySideBar() {
  return (
    <div className="flex w-full flex-col">
      <div className="flex md:z-10 flex-col gap-3 md:pb-3 bg-background md:sticky md:top-0">
        <HeaderInventory />
        <div className="border-b" />
        <ActionsInventory />
        <div className="border-b" />
      </div>
      <div className="max-md:hidden">
        <RecentActivityInventory />
      </div>
    </div>
  );
}

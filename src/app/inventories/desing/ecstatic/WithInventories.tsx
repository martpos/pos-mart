import { BadgesInventories, InventoriesTable, PaginationInventories } from "..";

export function WithInventories() {
  return (
    <>
      <BadgesInventories />
      <PaginationInventories />
      <InventoriesTable />
    </>
  );
}

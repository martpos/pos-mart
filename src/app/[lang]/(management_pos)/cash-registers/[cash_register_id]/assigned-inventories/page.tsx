import { TableAssignedInventories } from './_components';

export default function PageAssignedInventories() {
  return (
    <div className="flex-col w-full flex gap-7">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-medium">Assigned Inventories</h2>
        <p className="text-sm text-muted-foreground">
          Assign one or more inventories to define the products available for sale.
        </p>
      </div>
      <TableAssignedInventories />
    </div>
  );
}

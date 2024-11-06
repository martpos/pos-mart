import { TableInvoices } from './_components';

export default function PageSalesHistory() {
  return (
    <div className="flex-col w-full flex gap-7">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-medium">Sales History</h2>
        <p className="text-sm text-muted-foreground">
          Record of all invoices generated in the cash register.
        </p>
      </div>
      <TableInvoices />
    </div>
  );
}

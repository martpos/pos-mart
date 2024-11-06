import { TableCashClosings } from './_components';

export default function page() {
  return (
    <div className="flex-col w-full flex gap-7">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-medium">Cash Closings History</h2>
        <p className="text-sm text-muted-foreground">
          View the complete history of past cash closings, including detailed summaries
        </p>
      </div>
      <TableCashClosings />
    </div>
  );
}

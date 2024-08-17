import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDateToMonthDayYear } from '@/utilities';

interface Card {
  title: string;
  id: string;
  inventories: number;
  last_updated: string;
}

export function CardCashRegister({ title, id, inventories, last_updated }: Card) {
  return (
    <Card className="overflow-hidden xl:w-[49.3%]  max-xl:w-full rounded-md shadow-none">
      <CardHeader className="flex px-6 flex-row bg-muted/50">
        <div className="grid gap-0.5">
          <CardTitle className="cursor-auto flex items-center gap-2 text-lg">{title}</CardTitle>
          <span className="text-xs whitespace-nowrap text-ellipsis overflow-hidden w-full text-muted-foreground">
            {id}
          </span>
        </div>
      </CardHeader>
      <CardContent className="p-6 text-sm">
        <ul className="grid gap-3">
          <li className="flex items-center justify-between">
            <span className="text-muted-foreground">Assigned inventories</span>
            <span>{inventories}</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-muted-foreground">Last updated</span>
            <time dateTime={last_updated}>{formatDateToMonthDayYear(last_updated)}</time>
          </li>
        </ul>
      </CardContent>
      <CardFooter className="flex flex-row items-center px-6 py-3">
        <Button variant="secondary" className="border max-xl:w-full">
          Enter
        </Button>
      </CardFooter>
    </Card>
  );
}

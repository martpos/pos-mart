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
    <Card className="overflow-hidden w-[49.3%] max-xl:w-full rounded-md shadow-none">
      <CardHeader className="flex px-6 flex-row bg-muted/50">
        <div className="grid gap-0.5">
          <CardTitle className="cursor-auto flex items-center gap-2 text-lg">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-6 text-sm">
        <div className="grid gap-3">
          <ul className="grid gap-3">
            <li className="flex   items-center justify-between">
              <span className="text-muted-foreground">ID</span>
              <span className="whitespace-nowrap">{id}</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-muted-foreground">Assigned inventories</span>
              <span>{inventories}</span>
            </li>
          </ul>
        </div>
      </CardContent>
      <CardFooter className="flex flex-row items-center border-t bg-muted/50 px-6 py-3">
        <div className="text-xs text-muted-foreground">
          Last updated <time dateTime="2023-11-23">{formatDateToMonthDayYear(last_updated)}</time>
        </div>
        <div className="ml-auto flex gap-2">
          <Button>
            <span>Enter</span>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}

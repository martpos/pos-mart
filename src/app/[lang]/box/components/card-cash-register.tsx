import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export function CardCashRegister() {
  return (
    <Card className="overflow-hidden w-[49%] max-xl:w-full rounded-md shadow-none">
      <CardHeader className="flex px-6 flex-row items-center bg-muted/50">
        <div className="grid gap-0.5">
          <CardTitle className="cursor-auto flex items-center gap-2 text-lg">Cash Register</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-6 text-sm">
        <div className="grid gap-3">
          <ul className="grid gap-3">
            <li className="flex items-center justify-between">
              <span className="text-muted-foreground">Active</span>
              <span>Yes</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-muted-foreground">Total Products Sold</span>
              <span>1,234</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-muted-foreground">Total Revenue</span>
              <span>$12,345.67</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-muted-foreground">Assigned inventories</span>
              <span>50</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-muted-foreground">PIN</span>
              <span>1234</span>
            </li>
          </ul>
        </div>
      </CardContent>
      <CardFooter className="flex flex-row items-center border-t bg-muted/50 px-6 py-3">
        <div className="text-xs text-muted-foreground">
          Last updated <time dateTime="2023-11-23">June 16, 2024</time>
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

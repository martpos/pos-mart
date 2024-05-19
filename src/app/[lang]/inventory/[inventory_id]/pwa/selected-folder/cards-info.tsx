import { Card, CardContent, CardHeader, CardTitle } from "@/components";
import { Anvil, FastForward, FileBox, Files } from "lucide-react";

export function CardsInfo() {
  return (
    <div className="flex w-full max-xl:flex-col gap-3">
      <div className="flex w-full gap-3">
        <Card className="shadow-none rounded-sm w-full">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Basic Product</CardTitle>
            <FastForward className="h-4 w-4 stroke-1 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
          </CardContent>
        </Card>
        <Card className="shadow-none rounded-sm w-full">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">
              Product box/unit
            </CardTitle>
            <FileBox className="h-4 w-4 stroke-1 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
          </CardContent>
        </Card>
      </div>
      <div className="flex w-full gap-3">
        <Card className="shadow-none rounded-sm w-full">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">
              Product unit with variants
            </CardTitle>
            <Files className="h-4 w-4 stroke-1 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
          </CardContent>
        </Card>
        <Card className="shadow-none rounded-sm w-full">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Bulk product</CardTitle>
            <Anvil className="h-4 w-4 stroke-1 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

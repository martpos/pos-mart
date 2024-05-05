import { Button, H3 } from "@/components";

export function ExportData() {
  return (
    <section className="flex flex-col gap-5 w-full">
      <H3 className="w-full border-b">Export Data</H3>
      <div>
        <p className="text-sm text-muted-foreground">
          Export all the information of this inventory in json or excel tables
        </p>
        <Button className="w-fit border" variant="secondary">
          Export
        </Button>
      </div>
    </section>
  );
}

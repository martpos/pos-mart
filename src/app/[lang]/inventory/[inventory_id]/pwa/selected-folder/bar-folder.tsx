import { Button, InputSearch } from "@/components";

export function BarFolder() {
  return (
    <nav className="flex gap-5">
      <InputSearch placeholder="Search Product" />
      <Button className="border" variant="secondary">
        Create Product
      </Button>
    </nav>
  );
}

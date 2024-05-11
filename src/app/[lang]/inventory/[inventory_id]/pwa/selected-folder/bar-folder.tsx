import Link from "next/link";
import { Button, InputSearch } from "@/components";
import { useParams } from "next/navigation";

export function BarFolder() {
  const { lang, inventory_id }: { lang: string; inventory_id: string } =
    useParams();

  return (
    <nav className="flex gap-5">
      <InputSearch placeholder="Search Product" />
      <Button asChild className="border" variant="secondary">
        <Link href={`/${lang}/inventory/${inventory_id}/create_product`}>
          Create Product
        </Link>
      </Button>
    </nav>
  );
}

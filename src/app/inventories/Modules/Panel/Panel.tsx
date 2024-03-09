"use client";

import Link from "next/link";
import { Header, Navigation } from "@/Patterns";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export function PanelInventory() {
  const pn = usePathname();

  return (
    <>
      <Header
        title="Inventories"
        action={
          <Button variant="secondary" className="flex gap-1" size="xs" asChild>
            <Link href={`${pn}/create_inventory`}>
              <Plus className="w-4 h-4" />
              <span>Create a inventory</span>
            </Link>
          </Button>
        }
        back="/"
      />
      <Navigation
        buttons={[
          { text: "All inventories", href: "/inventories" },
          { text: "Search", href: `/inventories/search` },
        ]}
        point={{ show: true, animation: false }}
      />
    </>
  );
}

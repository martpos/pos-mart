"use client";

import { Button, Render } from "@/components";
import { useOpenFolder } from "../../context/seleted-folder";
import { useDictionary, useFolder, useInventory } from "@/contexts";
import { cn } from "@/models";
import Link from "next/link";

interface Props extends cn {
  slug: string;
  status: boolean;
}

export function ButtonCreate({ children = "Create", status, slug }: Props) {
  const { isOpen } = useOpenFolder();
  const { dataFolder } = useFolder();
  const { inventory } = useInventory();
  const { lang } = useDictionary();
  let isErrors = dataFolder?.code === 401 || dataFolder?.code === 404;

  return (
    <Render condition={isOpen}>
      <Render condition={!isErrors}>
        <Button disabled={!status} className="shadow-none" variant="outline">
          <Link
            href={
              status
                ? `/${lang}/inventory/${inventory?.uuid}/create_product/${slug}`
                : ""
            }
          >
            {children}
          </Link>
        </Button>
      </Render>
    </Render>
  );
}

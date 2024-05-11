"use client";

import { Button, Render } from "@/components";
import { useFolder } from "@/contexts";
import { Loader2 } from "lucide-react";
import { ReactNode } from "react";
import { useOpenFolder } from "../context";
import { useParams, usePathname, useRouter } from "next/navigation";

interface Props {
  children?: ReactNode;
}

export function LoadingFolder({ children }: Props) {
  const { dataFolder } = useFolder();
  const { closeAFolder } = useOpenFolder();
  const { push } = useRouter();
  const path = usePathname();
  const { inventory_id, lang }: { lang: string; inventory_id: string } =
    useParams();
  const pathInventoryContent = `/${lang}/inventory/${inventory_id}`;
  const isPathInventoryContent = path === pathInventoryContent;
  let isErrors = dataFolder?.code === 401 || dataFolder?.code === 404;

  return (
    <Render
      condition={dataFolder !== undefined}
      failed={
        <div className="w-full h-[400px] flex justify-center items-center">
          <Loader2 className="stroke-1 animate-spin" />
        </div>
      }
    >
      <Render
        condition={!isErrors}
        failed={
          <div className="w-full h-[400px] flex-col gap-3 flex justify-center items-center">
            <span className="text-xl font-semibold">{dataFolder?.message}</span>
            <Button
              onClick={() => {
                if (isPathInventoryContent) {
                  push(pathInventoryContent);
                }
                closeAFolder();
              }}
              variant="secondary"
            >
              Folders
            </Button>
          </div>
        }
      >
        {children}
      </Render>
    </Render>
  );
}

"use client";

import { Render } from "@/components";
import { useOpenFolder } from "../context";
import { useParams, useRouter } from "next/navigation";
import { cn } from "@/models";
import { LoadingFolder } from "../components";

export function ValidateFolder({ children }: cn) {
  const { isOpen } = useOpenFolder();
  const { push } = useRouter();
  const params = useParams();
  const url_back = `/${params.lang}/inventory/${params.inventory_id}`;

  return (
    <Render
      condition={isOpen}
      dependencies={[isOpen]}
      fn={() => {
        if (!isOpen) {
          push(url_back);
        }
      }}
    >
      <LoadingFolder>{children}</LoadingFolder>
    </Render>
  );
}

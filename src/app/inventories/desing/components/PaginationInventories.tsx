"use client";
import { Pagination } from "@/Patterns";
import { useInventories } from "@/context-mart";
import { useValues } from "..";

export function PaginationInventories() {
  const { dataInventories, updateInventories } = useInventories();
  const { back, next } = useValues();

  return (
    <Pagination
      page={dataInventories?.page ?? 1}
      results={dataInventories?.docs?.length ?? 0}
      refresh={updateInventories}
      back={{
        disabled: (dataInventories?.page ?? 1) === 1,
        onClick: back,
      }}
      next={{
        disabled: (dataInventories?.page! ?? 1) >= dataInventories?.totalPages!,
        onClick: next,
      }}
    />
  );
}

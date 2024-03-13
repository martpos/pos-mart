import { children } from "@/types";
import React from "react";

export function LayoutPage({ children }: children) {
  return (
    <div className="w-full flex justify-center pb-5">
      <div className="w-full max-w-[1100px] flex justify-center flex-col">
        {children}
      </div>
    </div>
  );
}

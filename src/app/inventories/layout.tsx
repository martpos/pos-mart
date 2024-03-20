import { LayoutPage } from "@/components/LayoutPage";
import { children } from "@/types";
import { Metadata } from "next";
import { PanelInventories } from "./desing";
import { Suspense } from "react";
import { Loader } from "@/components/Loader";

export const metadata: Metadata = {
  title: "Inventories Mart POS",
  description: "Craft, refine, and expertly oversee your inventories.",
};

export default function layout({ children }: children) {
  return (
    <LayoutPage>
      <Suspense fallback={<Loader />}>
        <PanelInventories />
        {children}
      </Suspense>
    </LayoutPage>
  );
}

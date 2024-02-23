import { LayoutPage } from "@/components/LayoutPage";
import { children } from "@/types";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inventories Mart",
  description: "Craft, refine, and expertly oversee your inventories.",
};

export default function layout({ children }: children) {
  return <LayoutPage>{children}</LayoutPage>;
}

import { Metadata } from "next";
import { LayoutPrivateInventory } from "./LayoutPrivateInventory";
import { children } from "@/types";

export const metadata: Metadata = {
  title: "Folders Mart",
};

export default function layout({ children }: children) {
  return <LayoutPrivateInventory>{children}</LayoutPrivateInventory>;
}

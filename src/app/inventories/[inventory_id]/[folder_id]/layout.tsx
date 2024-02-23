import { Metadata } from "next";
import { LayoutFolderNotFount } from "./LayoutFolderNotFount";
import { children } from "@/types";

export const metadata: Metadata = {
  title: "Products Mart",
};

export default function layout({ children }: children) {
  return <LayoutFolderNotFount>{children}</LayoutFolderNotFount>;
}

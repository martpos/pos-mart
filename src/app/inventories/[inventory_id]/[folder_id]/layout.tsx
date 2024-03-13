import { Metadata } from "next";
import { LayoutFolderNotFount } from "./LayoutFolderNotFount";
import { children } from "@/types";
import { FolderProvider } from "@/context-mart";
import { Suspense } from "react";
import { FolderProductsProvider } from "@/context-mart/pos/products/getFolderProducts";

export const metadata: Metadata = {
  title: "Products Mart",
};

export default function layout({ children }: children) {
  return (
    <Suspense fallback>
      <FolderProvider>
        <FolderProductsProvider>
          <LayoutFolderNotFount>{children}</LayoutFolderNotFount>
        </FolderProductsProvider>
      </FolderProvider>
    </Suspense>
  );
}

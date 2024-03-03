import { LayoutPage } from "@/components/LayoutPage";
import { children } from "@/types";

export default function Layout({ children }: children) {
  return <LayoutPage>{children}</LayoutPage>;
}

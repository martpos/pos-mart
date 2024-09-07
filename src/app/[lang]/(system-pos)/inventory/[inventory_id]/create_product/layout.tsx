import { cn } from "@/models";
import { ValidateFolder } from "./validate-folder";

export default function LayoutCreateProduct({ children }: cn) {
  return <ValidateFolder>{children}</ValidateFolder>;
}

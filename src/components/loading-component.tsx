import { ReactNode } from "react";
import { Skeleton } from "./ui";

interface Props {
  children?: ReactNode;
  loading?: ReactNode;
  isLoading?: boolean;
}

export function LoadingComponent({
  children,
  isLoading = true,
  loading = <Skeleton className="w-full h-16" />,
}: Props) {
  return isLoading ? loading : children;
}

import { ReactNode } from "react";

interface RenderProps {
  condition?: boolean | undefined | null;
  children?: ReactNode;
  failed?: ReactNode;
}

export function Render(props: RenderProps) {
  const { children = "", condition = true, failed = null } = props;
  return condition ? children : failed;
}

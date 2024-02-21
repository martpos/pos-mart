import { ReactNode } from "react";

interface Props {
  condition: boolean;
  elementCheck: ReactNode;
  elementFaild?: ReactNode;
}

export function ComponentValidator({
  condition,
  elementCheck,
  elementFaild = <></>,
}: Props) {
  if (condition) {
    return <>{elementCheck}</>;
  } else {
    return <>{elementFaild}</>;
  }
}

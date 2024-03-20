import { Badge } from "@/components/ui/badge";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ReactNode } from "react";

interface SectionProps {
  title?: string;
  description?: ReactNode;
  children?: ReactNode;
  variant?: "default" | "secondary" | "destructive" | "outline";
}

export function Section(props: SectionProps) {
  const {
    title = "Title",
    description = "Description:Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio laboriosam maxime, enim excepturi minus doloribus omnis ipsam deserunt molestias dolorem officiis sequi vitae impedit voluptate soluta modi id eligendi magni.",
    variant,
    children,
  } = props;
  return (
    <div className="pt-3 px-3">
      <Badge
        variant={variant ?? "outline"}
        className="rounded-lg items-start font-normal p-5 w-full flex flex-col gap-3"
      >
        {title !== "" && description !== "" && (
          <CardHeader className="pt-5 p-0">
            <CardTitle className="font-bold">{title}</CardTitle>
            <CardDescription className="opacity-90 max-w-[600px]">
              {description}
            </CardDescription>
          </CardHeader>
        )}
        <CardContent className="w-full px-0 py-0">{children}</CardContent>
      </Badge>
    </div>
  );
}

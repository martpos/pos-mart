import { ReactNode } from "react";
import { Render } from "@/components";
import { ScrollArea } from "@/components/ui";

interface Props {
  sidebar?: ReactNode;
  children?: ReactNode;
}

export function LayoutSideBarContent(props: Props) {
  const {
    sidebar = <div className="h-[400px] w-full">side bar</div>,
    children = <div className="h-[400px] w-full">content</div>,
  } = props;
  return (
    <Render>
      <div className="flex max-md:hidden justify-between h-full w-full">
        <ScrollArea className="w-full py-5 h-full md:border-r max-w-[300px]">
          {sidebar}
        </ScrollArea>
        <ScrollArea className="w-full pl-5 py-5 h-full">{children}</ScrollArea>
      </div>
      <div className="h-full w-full md:hidden py-5">{children}</div>
    </Render>
  );
}

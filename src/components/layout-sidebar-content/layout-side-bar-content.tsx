import { Render } from "@/components";
import { ScrollArea } from "@/components/ui";
import { cn } from "@/models";
import { ReactNode } from "react";

interface Props extends cn {
  sidebar?: ReactNode;
}

export function LayoutSideBarContent(props: Props) {
  const {
    sidebar = <div className="h-[400px] w-full">side bar</div>,
    children = <div className="h-[400px] w-full">content</div>,
  } = props;

  return (
    <Render>
      <div className="flex max-lg:hidden justify-between gap-3 h-full w-full">
        <ScrollArea className="py-3 h-full min-w-[300px] max-w-[300px] w-[300px]">
          <div className="p-1 w-full h-full">{sidebar}</div>
        </ScrollArea>
        <div className="border-l" />
        <ScrollArea className="w-full py-3 h-full">
          <div className="p-1 w-full h-full">{children}</div>
        </ScrollArea>
      </div>
      <div className="h-full w-full lg:hidden py-3">{children}</div>
    </Render>
  );
}

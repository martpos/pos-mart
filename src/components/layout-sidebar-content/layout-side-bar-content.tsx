import { Render } from '@/components';
import { ScrollArea } from '@/components/ui';
import { ReactNode } from 'react';

interface Props {
  sidebar?: ReactNode;
  children?: ReactNode;
}

export function SplitViewLayout({ sidebar, children }: Props) {
  return (
    <Render>
      <div className="flex max-lg:hidden justify-between gap-3 h-full w-full">
        <ScrollArea className="py-3 h-full min-w-[300px] max-w-[300px] w-[300px]">
          <div className="p-1 w-full h-full">{sidebar || <div className="h-[400px] w-full">side bar</div>}</div>
        </ScrollArea>
        <div className="border-l" />
        <ScrollArea className="w-full py-3 h-full">
          <div className="p-1 w-full h-full">{children || <div className="h-[400px] w-full">content</div>}</div>
        </ScrollArea>
      </div>
      <div className="h-full w-full lg:hidden py-3">{children || <div className="h-[400px] w-full">content</div>}</div>
    </Render>
  );
}

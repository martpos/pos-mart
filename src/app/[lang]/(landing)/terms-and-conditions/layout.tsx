import { TableOfContents } from '@/components/table-of-contents-toc';

export default function LayoutTermAndConditions({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-4 flex gap-10 justify-between py-8 md:px-28">
      <main>{children}</main>
      <aside className="min-w-[250px] max-md:hidden w-full">
        <TableOfContents />
      </aside>
    </div>
  );
}

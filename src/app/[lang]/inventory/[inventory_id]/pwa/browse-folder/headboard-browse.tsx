import { H3 } from "@/components";

export default function HeadboardBrowse() {
  return (
    <header className="flex w-full justify-between items-start">
      <div className="flex flex-col justify-start">
        <H3 className="flex items-center">
          <span>Browse this inventory</span>
        </H3>
        <p className="text-sm h-[14px] text-neutral-500">
          Open a folder to see its contents
        </p>
      </div>
    </header>
  );
}

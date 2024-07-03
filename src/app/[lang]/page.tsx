import { Badge } from '@/components';

export default function Page() {
  return (
    <div className="flex w-full h-full items-center justify-center p-10">
      <h1 className="flex items-center flex-col gap-3">
        <span className="text-5xl">Welcome to</span>

        <Badge>POS MART</Badge>
      </h1>
    </div>
  );
}

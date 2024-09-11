import { Alert, AlertDescription, AlertTitle, Skeleton } from '@/components';
import dynamic from 'next/dynamic';

const Info = dynamic(
  async () => {
    const mod = await import('lucide-react');
    return mod.Info;
  },
  {
    ssr: false,
    loading: () => <Skeleton className="w-4 h-4 rounded-full" />,
  },
);

export default function Page() {
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <Alert className="max-w-[400px] flex gap-2">
        <span className="h-4 w-4">
          <Info className="h-4 w-4" />
        </span>
        <div>
          <AlertTitle>Working on it</AlertTitle>
          <AlertDescription>This section will be ready soon</AlertDescription>
        </div>
      </Alert>
    </div>
  );
}

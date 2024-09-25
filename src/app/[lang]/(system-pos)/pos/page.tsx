import { Alert, AlertDescription, AlertTitle } from '@/components';
import { Info } from 'lucide-react';

export default function Page() {
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <Alert className="max-w-[400px]">
        <Info className="h-4 w-4" />
        <AlertTitle>Working on it</AlertTitle>
        <AlertDescription>This section will be ready soon</AlertDescription>
      </Alert>
    </div>
  );
}

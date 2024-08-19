'use client';

import { Loader2 } from 'lucide-react';

export default function Loading() {
  return (
    <div className="w-full text-muted-foreground gap-1 flex-col h-[400px] flex justify-center items-center">
      <Loader2 className="animate-spin w-4 h-4" />
    </div>
  );
}

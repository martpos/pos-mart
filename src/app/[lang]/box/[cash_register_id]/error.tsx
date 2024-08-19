'use client'; // Error boundaries must be Client Components

import { Button } from '@/components';
import { useEffect } from 'react';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.log(error);
  }, [error]);

  return (
    <div>
      <h2>{error.message}</h2>
      <Button onClick={() => reset()}>Try again</Button>
    </div>
  );
}

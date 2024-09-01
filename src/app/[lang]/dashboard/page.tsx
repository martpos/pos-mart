'use client';

import { useCounterStore } from '@/store/counter-store';

export default function Page() {
  const { count, decrement } = useCounterStore();
  return (
    <div>
      dashboard {count} <button onClick={decrement}>minus</button>
    </div>
  );
}

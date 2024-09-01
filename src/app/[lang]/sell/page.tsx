'use client';

import { useCounterStore } from '@/store/counter-store';

export default function Page() {
  const { count, increment } = useCounterStore();
  return (
    <div>
      sell {count}
      <button onClick={increment}>add</button>
    </div>
  );
}

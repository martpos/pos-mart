'use client';

import { calculateTimeAgo } from '@/utilities';
import { useEffect, useState } from 'react';

interface Props {
  dateString: string | undefined;
}

export function TimeAgo({ dateString }: Props) {
  const [timeAgo, setTimeAgo] = useState<{ time: number; name: string } | string>(calculateTimeAgo(dateString));

  useEffect(() => {
    const interval = setInterval(() => {
      const newTimeAgo = calculateTimeAgo(dateString);
      if (newTimeAgo !== undefined) {
        setTimeAgo(newTimeAgo);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [dateString]);

  const timeNumber = typeof timeAgo !== 'string' ? timeAgo.time : 0;
  const timeName = typeof timeAgo !== 'string' ? timeAgo.name : '';

  return (
    <span>
      {timeNumber}
      {timeName}
    </span>
  );
}

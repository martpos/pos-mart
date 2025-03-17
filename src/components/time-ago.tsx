'use client';

import { calculateTimeAgo } from '@/utilities';
import { useEffect, useState } from 'react';

interface Props {
  dateString: string | undefined;
}

export function TimeAgo({ dateString }: Props) {
  const [timeAgo, setTimeAgo] = useState<{ time: number; name: string } | string>(
    calculateTimeAgo(dateString),
  );

  useEffect(() => {
    const updateInterval = () => {
      const newTimeAgo = calculateTimeAgo(dateString);
      if (newTimeAgo !== undefined) {
        setTimeAgo(newTimeAgo);
      }
    };

    const getDynamicInterval = () => {
      if (typeof timeAgo === 'string') return 1000;

      switch (timeAgo.name) {
        case 'd':
          return 1000 * 60 * 60;
        case 'h':
          return 1000 * 60;
        case 'm':
          return 1000;
        case 's':
          return 1000;
        default:
          return 1000;
      }
    };

    const interval = setInterval(updateInterval, getDynamicInterval());

    return () => clearInterval(interval);
  }, [dateString, timeAgo]);

  const timeNumber = typeof timeAgo !== 'string' ? timeAgo.time : 0;
  const timeName = typeof timeAgo !== 'string' ? timeAgo.name : '';

  return (
    <span>
      {timeNumber}
      {timeName}
    </span>
  );
}

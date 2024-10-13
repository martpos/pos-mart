'use client';

import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCopyToClipboard } from 'usehooks-ts';

export function CopyID({ id }: { id: string }) {
  const [_, copy] = useCopyToClipboard();
  const [isCopy, setIsCopy] = useState(false);

  const handleCopy = (text: string) => () => {
    copy(text)
      .then(() => {
        setIsCopy(true);
      })
      .catch(() => {
        setIsCopy(false);
      });
  };

  useEffect(() => {
    if (isCopy) {
      setTimeout(() => {
        setIsCopy(false);
      }, 500);
    }
  }, [isCopy]);

  return (
    <div
      onClick={handleCopy(id)}
      className="flex transition-all w-full overflow-hidden group cursor-pointer items-center gap-1"
    >
      <span className="whitespace-nowrap text-ellipsis overflow-hidden max-sm:w-[200px] md:w-full">{id}</span>
      {isCopy ? (
        <Check className="min-w-[14px] w-[14px] text-green-500 h-[14px] stroke-1" />
      ) : (
        <Copy className="min-w-[14px] w-[14px] group-hover:text-current h-[14px] text-muted-foreground stroke-1" />
      )}
    </div>
  );
}

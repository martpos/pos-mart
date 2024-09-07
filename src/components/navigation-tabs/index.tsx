'use client';

import { useEffect, useRef, useState } from 'react';
import { LogoMart, ScrollArea, ScrollBar } from '..';
import { SlideTabs, Tab } from './taps';
import { motion } from 'framer-motion';

interface Props {
  children?: React.ReactNode;
  tabs: Tab[];
}

export function NavigationTabs({ children, tabs }: Props) {
  const refTabs = useRef<HTMLDivElement | null>(null);
  const [isAtTop, setIsAtTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (refTabs.current) {
        const divTop = refTabs.current.getBoundingClientRect().top;
        setIsAtTop(divTop <= 15);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <motion.div
        layout
        ref={refTabs}
        className="w-full flex items-center bg-card sticky top-0 z-20 px-4 md:px-[24px] border-b"
      >
        {isAtTop && (
          <motion.div initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
            <LogoMart size={30} />
          </motion.div>
        )}
        <ScrollArea className="w-full flex items-start">
          <motion.div>
            <SlideTabs tabs={tabs} />
            <ScrollBar className="opacity-0" orientation="horizontal" />
          </motion.div>
        </ScrollArea>
      </motion.div>
      <main className="flex h-full min-h-screen w-full gap-4 px-4 md:px-[24px]">{children}</main>
    </>
  );
}

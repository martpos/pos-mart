'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { LogoMart, ScrollArea, ScrollBar } from '..';
import { FooterPage } from '../vercel-footer-columns';
import { SlideTabs, Tab } from './taps';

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
        className="w-full flex items-center bg-card sticky top-0 z-20 md:px-[24px] border-b"
      >
        {isAtTop && (
          <motion.div className="max-md:hidden" initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
            <LogoMart size={30} />
          </motion.div>
        )}
        <ScrollArea className="w-full flex items-start">
          <SlideTabs tabs={tabs} />
          <ScrollBar className="opacity-0" orientation="horizontal" />
        </ScrollArea>
      </motion.div>
      <main className="flex h-full min-h-screen w-full gap-4 px-4 md:px-[24px]">{children}</main>
      <FooterPage />
    </>
  );
}

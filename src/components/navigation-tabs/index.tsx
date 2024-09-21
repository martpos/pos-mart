'use client';

import { useDictionary } from '@/contexts';
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { LogoMart, ScrollArea, ScrollBar } from '..';
import { FooterPOS } from '../footer-pos';
import { SlideTabs, Tab } from './taps';

interface Props {
  children?: React.ReactNode;
  tabs: Tab[];
}

export function NavigationTabs({ children, tabs }: Props) {
  const refTabs = useRef<HTMLDivElement | null>(null);
  const [isAtTop, setIsAtTop] = useState(false);
  const { lang } = useDictionary();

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
        className="w-full flex items-center dark:bg-card bg-background sticky top-0 z-20 md:px-[24px] border-b dark:border-muted/50"
      >
        {isAtTop && (
          <motion.div
            className="max-md:hidden"
            transition={{
              ease: 'anticipate',
            }}
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -30, opacity: 0 }}
          >
            <LogoMart size={30} />
          </motion.div>
        )}
        <ScrollArea className="w-full flex items-start">
          <motion.div className="w-full" layout>
            <SlideTabs tabs={tabs} />
            <ScrollBar className="opacity-0" orientation="horizontal" />
          </motion.div>
        </ScrollArea>
      </motion.div>
      <main className="h-full min-h-screen w-full">{children}</main>
      <FooterPOS lang={lang} />
    </>
  );
}

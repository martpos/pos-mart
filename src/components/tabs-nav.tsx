'use client';

import clsx from 'clsx';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { Dispatch, SetStateAction, useEffect, useMemo, useRef, useState } from 'react';
import { useWindowSize } from 'usehooks-ts';

export interface Tab {
  name: string;
  href: string;
}

interface SlideTabsProps {
  tabs: Tab[];
}

export const TabsNav = ({ tabs: tabsArray }: SlideTabsProps) => {
  const [position, setPosition] = useState<Position>({
    left: 0,
    width: 0,
    opacity: 0,
  });
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  const [borderPosition, setBorderPosition] = useState<Position>({
    left: 0,
    width: 0,
    opacity: 0,
  });
  const pathname = usePathname();
  const { lang } = useParams();
  const { width } = useWindowSize();
  const tabs = useMemo(() => tabsArray, [tabsArray]);

  useEffect(() => {
    const activeTab = tabs.find((tab) => `/${lang}${tab.href}` === pathname)?.name || null;
    if (!activeTab) {
      setBorderPosition({
        left: 0,
        width: 0,
        opacity: 0,
      });
    }
    setActiveTab(activeTab);
  }, [pathname, lang, tabs]);

  useEffect(() => {
    if (activeTab) {
      const tabElement = document.querySelector(`[data-tab="${activeTab}"]`);
      if (tabElement) {
        const { offsetLeft, offsetWidth } = tabElement as HTMLLIElement;
        setBorderPosition({
          left: offsetLeft,
          width: offsetWidth,
          opacity: 1,
        });
      }
    }
  }, [activeTab, width]);

  return (
    <ul
      onMouseLeave={() => {
        setPosition((pv) => ({
          ...pv,
          opacity: 0,
        }));
        setHoveredTab(null);
      }}
      className="relative flex w-fit"
    >
      {tabs.map((tab) => (
        <Tab
          key={tab.name}
          setPosition={setPosition}
          activeTab={activeTab}
          hoveredTab={hoveredTab}
          setHoveredTab={setHoveredTab}
          name={tab.name}
          href={`/${lang}${tab.href}`}
        >
          {tab.name}
        </Tab>
      ))}
      <Cursor position={position} />
      <Border position={borderPosition} />
    </ul>
  );
};

const Tab = ({
  children,
  setPosition,
  activeTab,
  hoveredTab,
  setHoveredTab,
  name,
  href,
}: {
  children: string;
  setPosition: Dispatch<SetStateAction<Position>>;
  activeTab: string | null;
  hoveredTab: string | null;
  setHoveredTab: Dispatch<SetStateAction<string | null>>;
  name: string;
  href: string;
}) => {
  const ref = useRef<null | HTMLLIElement>(null);

  return (
    <Link href={href}>
      <li
        ref={ref}
        data-tab={name}
        onMouseEnter={() => {
          if (!ref?.current) return;

          const { width } = ref.current.getBoundingClientRect();

          setPosition({
            left: ref.current.offsetLeft,
            width,
            opacity: 1,
          });
          setHoveredTab(name);
        }}
        onMouseLeave={() => {
          setHoveredTab(null);
        }}
        className={clsx(
          'relative z-10 whitespace-nowrap text-nowrap flex tracking-tight items-center h-[47px] cursor-pointer transition-colors px-3 text-sm',
          {
            'text-current': activeTab === name || hoveredTab === name,
            'text-[#888]': activeTab !== name && hoveredTab !== name,
          },
        )}
      >
        {children}
      </li>
    </Link>
  );
};

const Cursor = ({ position }: { position: Position }) => {
  return (
    <motion.li
      animate={{
        ...position,
      }}
      className="absolute z-0 h-[32px] bottom-2 rounded-sm dark:md:bg-secondary md:bg-border/80"
    />
  );
};

const Border = ({ position }: { position: Position }) => {
  return (
    <motion.div
      animate={{
        left: position.left,
        width: position.width,
        opacity: position.opacity,
      }}
      className="absolute bottom-0 h-[1.5px] bg-current"
    />
  );
};

type Position = {
  left: number;
  width: number;
  opacity: number;
};

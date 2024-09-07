'use client';

import clsx from 'clsx';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { Dispatch, SetStateAction, useEffect, useMemo, useRef, useState } from 'react';

export const SlideTabs = () => {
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

  const tabs = useMemo(
    () => [
      { name: 'POS', href: '/pos' },
      { name: 'Dashboard', href: '/dashboard' },
      { name: 'Inventories', href: '/inventory' },
      { name: 'Cash Registers', href: '/box' },
    ],
    [],
  );

  useEffect(() => {
    const activeTab = tabs.find((tab) => `/${lang}${tab.href}` === pathname)?.name || null;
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
  }, [activeTab]);

  return (
    <ul
      onMouseLeave={() => {
        setPosition((pv) => ({
          ...pv,
          opacity: 0,
        }));
        setHoveredTab(null);
      }}
      className="relative mx-auto flex w-full"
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
          'relative z-10 whitespace-nowrap text-nowrap flex tracking-tight items-center h-9 cursor-pointer transition-colors px-2.5 text-sm',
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
      className="absolute z-0 h-9 rounded-md md:bg-accent"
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
      className="absolute bottom-0 h-[1px] bg-current"
    />
  );
};

type Position = {
  left: number;
  width: number;
  opacity: number;
};

'use client';

import { generateTOC } from '@/utilities/generate-TOC';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export const TableOfContents = () => {
  const [toc, setToc] = useState<{ id: string; text: string; level: number }[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const generatedToc = generateTOC();
    setToc(generatedToc);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      let currentId: string | null = null;

      toc.forEach((heading) => {
        const element = document.getElementById(heading.id);
        if (element) {
          const top = element.getBoundingClientRect().top;
          if (top <= 100) {
            currentId = heading.id;
          }
        }
      });

      setActiveId(currentId);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [toc]);

  return (
    <nav className="sticky text-sm mt-5 top-[100px]">
      <span>En esta página</span>
      <ul className="flex flex-col gap-2">
        {toc.map((heading) => (
          <li
            key={heading.id}
            style={{
              marginLeft: heading.level === 2 || heading.level === 3 ? heading.level * 10 : 0,
            }}
            className="transition-all"
          >
            <a
              href={`#${heading.id}`}
              className={`transition-all ${activeId === heading.id ? 'text-blue-500 font-medium' : 'text-muted-foreground hover:text-current'}`}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

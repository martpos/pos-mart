/* eslint-disable react-hooks/exhaustive-deps */
import { useRef, useState, useEffect } from 'react';

export function useHorizontalDrag(containerRef: React.RefObject<HTMLElement>) {
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const handleMouseDown = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest('.scroll-bar-class')) {
      return;
    }

    setIsDragging(true);
    startX.current = e.clientX;
    if (containerRef.current) {
      scrollLeft.current = containerRef.current.scrollLeft;
      containerRef.current.style.userSelect = 'none';
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !containerRef.current) return;

    const distance = e.clientX - startX.current;
    containerRef.current.scrollLeft = scrollLeft.current - distance;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    if (containerRef.current) {
      containerRef.current.style.userSelect = '';
    }
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    if (containerRef.current) {
      containerRef.current.style.userSelect = '';
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('mousedown', handleMouseDown);
    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseup', handleMouseUp);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mousedown', handleMouseDown);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseup', handleMouseUp);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isDragging]);
}

'use client';

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;

    const isMobile =
      window.matchMedia('(max-width: 768px)').matches ||
      'ontouchstart' in window;
    if (isMobile) {
      cursor.style.display = 'none';
      ring.style.display = 'none';
      return;
    }

    let cx = 0,
      cy = 0;
    let rx = 0,
      ry = 0;

    const onMouseMove = (e: MouseEvent) => {
      cx = e.clientX;
      cy = e.clientY;
    };

    document.addEventListener('mousemove', onMouseMove);

    let animId: number;
    function animate() {
      cursor!.style.left = cx + 'px';
      cursor!.style.top = cy + 'px';

      rx += (cx - rx) * 0.15;
      ry += (cy - ry) * 0.15;
      ring!.style.left = rx + 'px';
      ring!.style.top = ry + 'px';

      animId = requestAnimationFrame(animate);
    }
    animate();

    const interactiveSelectors = 'a, button, .btn, .filter-btn, .partner-card, input';

    const onOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest(interactiveSelectors)) {
        cursor!.classList.add('hover');
        ring!.classList.add('hover');
      }
    };
    const onOut = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest(interactiveSelectors)) {
        cursor!.classList.remove('hover');
        ring!.classList.remove('hover');
      }
    };

    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed w-2 h-2 bg-accent rounded-full pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 transition-[width,height,background] duration-200 mix-blend-normal [&.hover]:w-10 [&.hover]:h-10 [&.hover]:bg-[rgba(200,152,31,0.3)] hidden md:block"
      />
      <div
        ref={ringRef}
        className="fixed w-9 h-9 border-[1.5px] border-[rgba(200,152,31,0.4)] rounded-full pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 transition-[width,height,border-color,opacity] duration-300 [&.hover]:w-[60px] [&.hover]:h-[60px] [&.hover]:border-[rgba(200,152,31,0.15)] [&.hover]:opacity-50 hidden md:block"
      />
    </>
  );
}

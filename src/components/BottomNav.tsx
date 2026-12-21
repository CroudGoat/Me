import React, { useEffect, useState } from 'react';
import type { RouteView } from '../data/siteContent';

interface BottomNavProps {
  activeView: RouteView;
  onNavigate: (view: RouteView) => void;
}

const NAV_ITEMS: { id: Exclude<RouteView, 'home'>; label: string }[] = [
  { id: 'works', label: 'Works' },
  { id: 'profile', label: 'Profile' },
  { id: 'social', label: 'Social' },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeView, onNavigate }) => {
  const activeIndex = NAV_ITEMS.findIndex((item) => item.id === activeView);
  const [indicatorIndex, setIndicatorIndex] = useState<number>(activeIndex >= 0 ? activeIndex : 0);

  useEffect(() => {
    if (activeIndex >= 0) {
      setIndicatorIndex(activeIndex);
    }
  }, [activeIndex]);

  const isVisible = activeIndex >= 0;

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed left-1/2 -translate-x-1/2 z-50 bg-white rounded-full p-[3px] md:p-[4px] bottom-[max(32px,10vh)] md:bottom-[16.39vh] w-[min(calc(100vw-48px),340px)] md:w-[25vw] h-[48px] md:h-[clamp(44px,2.865vw,72px)]"
    >
      <div className="relative grid grid-cols-3 h-full w-full items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-0 w-1/3 rounded-full bg-black/[0.09] transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{
            transform: `translateX(${indicatorIndex * 100}%)`,
            opacity: isVisible ? 1 : 0,
          }}
        />
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(isActive ? 'home' : item.id)}
              aria-current={isActive ? 'page' : undefined}
              className="relative z-10 h-full w-full flex items-center justify-center whitespace-nowrap shrink-0 rounded-full text-[#19694c] font-normal tracking-[-0.025em] leading-none text-[17px] md:text-[clamp(18px,1.667vw,42px)] cursor-pointer transition-opacity duration-150 hover:opacity-70 focus:outline-none focus-visible:underline underline-offset-4"
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

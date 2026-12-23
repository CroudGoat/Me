import React from 'react';
import type { RouteView } from '../data/siteContent';

interface BottomNavProps {
  activeView: RouteView;
  onNavigate: (view: RouteView) => void;
}

const NAV_ITEMS: { id: RouteView; label: string }[] = [
  { id: 'works', label: 'Works' },
  { id: 'profile', label: 'Profile' },
  { id: 'social', label: 'Social' },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeView, onNavigate }) => {
  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.id === activeView),
  );

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed left-1/2 -translate-x-1/2 z-50 bg-white rounded-full p-[3px] bottom-[max(28px,7vh)] md:bottom-[13.25vh] w-[min(calc(100vw-48px),340px)] md:w-[clamp(300px,25.3vw,390px)] h-[44px] md:h-[clamp(38px,2.85vw,46px)]"
    >
      <div className="relative grid grid-cols-3 h-full w-full items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-[2px] left-0 w-1/3 flex items-center justify-center transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
          style={{
            transform: `translateX(${activeIndex * 100}%)`,
          }}
        >
          <div className="h-full w-[82%] rounded-full bg-[#dddddd]" />
        </div>
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className="relative z-10 h-full w-full flex items-center justify-center whitespace-nowrap shrink-0 rounded-full text-[#111111] font-normal tracking-[-0.02em] leading-none text-[16px] md:text-[clamp(15px,1.28vw,19px)] cursor-pointer transition-opacity duration-150 hover:opacity-65 focus:outline-none focus-visible:underline underline-offset-4"
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

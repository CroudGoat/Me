import React from 'react';
import { WORKS, type WorkId } from '../data/siteContent';

interface WorksViewProps {
  selectedWorkId: WorkId | null;
  onSelectWork: (id: WorkId | null) => void;
  onGoHome: () => void;
}

export const WorksView: React.FC<WorksViewProps> = ({
  selectedWorkId,
  onSelectWork,
  onGoHome,
}) => {
  const selectedWork = selectedWorkId
    ? WORKS.find((work) => work.id === selectedWorkId) ?? null
    : null;

  if (selectedWork) {
    return (
      <main className="min-h-screen w-full relative overflow-y-auto md:overflow-hidden pb-36 md:pb-0">
        <div className="px-8 pt-16 md:p-0">
          <button
            type="button"
            onClick={() => onSelectWork(null)}
            className="text-white font-normal leading-none tracking-[-0.035em] cursor-pointer transition-opacity duration-150 hover:opacity-75 focus:outline-none focus-visible:underline underline-offset-8 text-[clamp(2.5rem,5.2vw,7rem)] md:fixed md:left-[18vw] md:top-1/2 md:-translate-y-1/2"
          >
            {selectedWork.title}
          </button>

          <div className="mt-12 md:mt-0 md:fixed md:left-[44.27vw] md:top-[26vh] md:w-[34vw] max-w-[660px] text-white">
            <div className="flex items-center mb-[4vh] text-[18px] md:text-[clamp(18px,1.5vw,32px)] leading-none tracking-[-0.02em]">
              <button
                type="button"
                onClick={() => onSelectWork(null)}
                className="cursor-pointer transition-opacity duration-150 hover:opacity-65 whitespace-nowrap shrink-0 focus:outline-none focus-visible:underline underline-offset-4"
              >
                ← Works
              </button>
            </div>

            <div className="space-y-[3.2vh] text-[16px] md:text-[clamp(16px,1.35vw,28px)] leading-[1.28] tracking-[-0.015em]">
              {selectedWork.summary.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-[4.2vh] text-[15px] md:text-[clamp(14px,1.15vw,24px)] leading-none tracking-[-0.015em]">
              <a
                href={selectedWork.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:underline underline-offset-4 transition-opacity duration-150 hover:opacity-80 whitespace-nowrap shrink-0"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full relative overflow-hidden">
      <div className="px-8 pt-24 md:p-0">
        <button
          type="button"
          onClick={onGoHome}
          aria-label="Return to home"
          className="text-white font-normal leading-none tracking-[-0.015em] cursor-pointer transition-opacity duration-150 hover:opacity-85 focus:outline-none focus-visible:underline underline-offset-8 text-[clamp(3.2rem,6.146vw,8.5rem)] md:fixed md:left-[20.26vw] md:top-1/2 md:-translate-y-1/2"
        >
          Works
        </button>

        <div className="mt-14 flex flex-col gap-10 md:mt-0 md:block">
          {WORKS.map((work, index) => (
            <button
              key={work.id}
              type="button"
              onClick={() => onSelectWork(work.id)}
              className={`block text-left text-white font-normal leading-none tracking-[-0.015em] whitespace-nowrap cursor-pointer transition-opacity duration-150 hover:opacity-70 focus:outline-none focus-visible:underline underline-offset-8 text-[clamp(1.75rem,2.5vw,3.5rem)] md:fixed md:left-[46.09vw] ${
                index === 0 ? 'md:top-[21.5vh]' : 'md:top-[34.25vh]'
              }`}
            >
              {work.title}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
};

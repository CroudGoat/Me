import React from 'react';
import { WORKS, type WorkId } from '../data/siteContent';

interface WorksViewProps {
  selectedWorkId: WorkId | null;
  onSelectWork: (id: WorkId | null) => void;
  onGoProfile: () => void;
}

export const WorksView: React.FC<WorksViewProps> = ({
  selectedWorkId,
  onSelectWork,
  onGoProfile,
}) => {
  const selectedWork = selectedWorkId
    ? WORKS.find((work) => work.id === selectedWorkId) ?? null
    : null;

  if (selectedWork) {
    return (
      <main className="min-h-screen w-full flex justify-center px-6 pt-[max(64px,14.2vh)] pb-32 md:pb-36">
        <div className="w-full max-w-[300px] md:max-w-[clamp(290px,22.5vw,340px)] text-white">
          <button
            type="button"
            onClick={() => onSelectWork(null)}
            className="mb-3 block text-left text-[14px] text-white/60 font-normal leading-none tracking-[-0.015em] cursor-pointer transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus:outline-none focus-visible:underline underline-offset-4"
          >
            ← Works
          </button>

          <button
            type="button"
            onClick={() => onSelectWork(null)}
            className="block text-left text-white font-normal leading-[1.08] tracking-[-0.045em] cursor-pointer transition-opacity duration-150 hover:opacity-80 focus:outline-none focus-visible:underline underline-offset-4 text-[clamp(2rem,2.72vw,2.6rem)]"
          >
            {selectedWork.title}
          </button>

          <div className="mt-3 space-y-5 text-white font-normal text-[clamp(15.5px,1.24vw,18.5px)] leading-[1.28] tracking-[-0.02em]">
            {selectedWork.summary.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {(selectedWork.githubUrl || selectedWork.externalUrl) && (
            <div className="mt-7 pt-5 border-t border-white/15">
              <a
                href={selectedWork.githubUrl ?? selectedWork.externalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center text-[15px] text-white/85 font-normal leading-none tracking-[-0.015em] transition-opacity duration-150 hover:opacity-65 hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus:outline-none focus-visible:underline"
              >
                {selectedWork.githubUrl ? 'GitHub ↗' : 'Open ↗'}
              </a>
            </div>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full flex justify-center px-6 pt-[max(64px,14.2vh)] pb-32 md:pb-36">
      <div className="w-full max-w-[300px] md:max-w-[clamp(290px,22.5vw,340px)] text-white">
        <button
          type="button"
          onClick={onGoProfile}
          aria-label="Return to profile"
          className="block text-left text-white font-normal leading-[1.08] tracking-[-0.045em] cursor-pointer transition-opacity duration-150 hover:opacity-80 focus:outline-none focus-visible:underline underline-offset-4 text-[clamp(2rem,2.72vw,2.6rem)]"
        >
          Works
        </button>

        <div className="mt-6 border-t border-white/15 divide-y divide-white/15">
          {WORKS.map((work) =>
            work.externalUrl ? (
              <a
                key={work.id}
                href={work.externalUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-4 flex items-baseline justify-between gap-4 text-left text-white font-normal leading-[1.2] tracking-[-0.02em] cursor-pointer transition-opacity duration-150 hover:opacity-65 focus:outline-none focus-visible:underline underline-offset-4"
              >
                <span className="text-[clamp(17px,1.4vw,21px)] whitespace-nowrap shrink-0">
                  {work.title}
                </span>
                <span className="text-[14px] text-white/50 shrink-0" aria-hidden="true">
                  ↗
                </span>
              </a>
            ) : (
              <button
                key={work.id}
                type="button"
                onClick={() => onSelectWork(work.id)}
                className="w-full py-4 flex items-baseline justify-between gap-4 text-left text-white font-normal leading-[1.2] tracking-[-0.02em] cursor-pointer transition-opacity duration-150 hover:opacity-65 focus:outline-none focus-visible:underline underline-offset-4"
              >
                <span className="text-[clamp(17px,1.4vw,21px)] whitespace-nowrap shrink-0">
                  {work.title}
                </span>
                <span className="text-[14px] text-white/50 shrink-0" aria-hidden="true">
                  →
                </span>
              </button>
            ),
          )}
        </div>
      </div>
    </main>
  );
};

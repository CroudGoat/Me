import React from 'react';
import { PROFILE_PARAGRAPHS } from '../data/siteContent';

export const ProfileView: React.FC = () => {
  return (
    <main className="min-h-screen w-full flex justify-center px-6 pt-[max(64px,14.2vh)] pb-32 md:pb-36">
      <div className="w-full max-w-[300px] md:max-w-[clamp(290px,22.5vw,340px)] text-white">
        <h1 className="text-left text-white font-normal leading-[1.08] tracking-[-0.045em] text-[clamp(2rem,2.72vw,2.6rem)]">
          CloudGoat
        </h1>

        <div className="mt-2.5 md:mt-[clamp(10px,0.9vw,14px)] space-y-6 md:space-y-[clamp(24px,2.2vw,32px)] text-white font-normal text-[clamp(15.5px,1.24vw,18.5px)] leading-[1.24] tracking-[-0.025em]">
          {PROFILE_PARAGRAPHS.map((text, index) => (
            <p key={index}>
              {text.replace(/\n/g, ' ')}
            </p>
          ))}
        </div>
      </div>
    </main>
  );
};

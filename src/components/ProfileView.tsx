import React from 'react';
import { PROFILE_PARAGRAPHS } from '../data/siteContent';

interface ProfileViewProps {
  onGoHome: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ onGoHome }) => {
  return (
    <main className="min-h-screen w-full relative overflow-y-auto md:overflow-hidden pb-36 md:pb-0">
      <div className="px-8 pt-24 md:p-0">
        <button
          type="button"
          onClick={onGoHome}
          aria-label="Return to home"
          className="text-white font-normal leading-none tracking-[-0.015em] cursor-pointer transition-opacity duration-150 hover:opacity-85 focus:outline-none focus-visible:underline underline-offset-8 text-[clamp(3.2rem,6.146vw,8.5rem)] md:fixed md:left-[20.73vw] md:top-1/2 md:-translate-y-1/2"
        >
          Profile
        </button>

        <div className="mt-12 md:mt-0 md:fixed md:left-[44.27vw] md:top-[38.89vh] md:w-[34.5vw]">
          <div className="text-white font-normal text-[clamp(1.05rem,1.667vw,2.4rem)] leading-[1.35] md:leading-[1.03125] tracking-[-0.05em] space-y-6 md:space-y-[4.72vh]">
            {PROFILE_PARAGRAPHS.map((text, index) => (
              <p key={index} className="md:whitespace-pre-line">
                {text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

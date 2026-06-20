import React from 'react';

interface KbdProps {
  keys: string[];
}

export const Kbd: React.FC<KbdProps> = ({ keys }) => {
  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {keys.map((key, index) => (
        <React.Fragment key={index}>
          {index > 0 && <span className="text-slate-600 text-xs font-semibold">+</span>}
          <span className="inline-flex items-center justify-center px-2.5 py-1 text-xs font-mono font-bold text-game-neon-blue bg-[#0f0f1d] border-b-2 border-r-2 border-slate-700/80 rounded-md shadow-[2px_2px_0px_rgba(0,0,0,0.8)] select-none">
            {key === 'Win' ? '⌘ Win' : key}
          </span>
        </React.Fragment>
      ))}
    </div>
  );
};

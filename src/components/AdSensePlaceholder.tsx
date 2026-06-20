import React from 'react';
import { ExternalLink } from 'lucide-react';

interface AdProps {
  slot: string;
  type?: 'banner' | 'square' | 'horizontal';
}

export const AdSensePlaceholder: React.FC<AdProps> = ({ slot, type = 'horizontal' }) => {
  // Array of realistic gaming & tech ads to simulate a premium look
  const ads = [
    {
      title: "Premium Mechanical Keyboards 2026",
      desc: "Up to 40% Off on Cherry MX Switch keyboards. Level up your shortcuts game.",
      cta: "Shop Now",
      brand: "KeyForge Gear"
    },
    {
      title: "Vercel Cloud Hosting for Devs",
      desc: "Deploy your frontend applications in seconds with pre-configured CI/CD pipelines.",
      cta: "Get Started Free",
      brand: "Vercel Inc."
    },
    {
      title: "GTA RP Server Hosting",
      desc: "Host your high-tickrate custom FiveM server with dedicated protection. Instant setup.",
      cta: "Rent Server",
      brand: "ApexGamer Servers"
    }
  ];

  // Pick one based on the slot to have variety
  const adIndex = Math.abs(slot.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)) % ads.length;
  const currentAd = ads[adIndex];

  if (type === 'banner') {
    return (
      <div className="w-full bg-[#111122]/80 border border-slate-800/80 rounded-xl p-4 overflow-hidden relative group transition-all hover:border-slate-700/80 my-6">
        <div className="absolute top-1 right-2 text-[10px] tracking-wider text-slate-500 font-medium font-mono uppercase">
          Advertisement (AdSense Simulation)
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-1">
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex w-12 h-12 rounded-lg bg-gradient-to-br from-game-neon-blue to-game-neon-pink items-center justify-center font-bold text-lg text-white font-display">
              AD
            </div>
            <div>
              <span className="text-[11px] text-game-neon-blue font-mono font-medium block">Sponsored by {currentAd.brand}</span>
              <h4 className="text-sm font-semibold text-slate-100 font-display transition-colors group-hover:text-game-neon-blue">{currentAd.title}</h4>
              <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{currentAd.desc}</p>
            </div>
          </div>
          <button className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-game-neon-blue hover:text-game-dark transition-all duration-300 font-display flex items-center gap-1.5 shrink-0">
            {currentAd.cta}
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#111122]/60 border border-slate-800/60 rounded-xl p-5 relative overflow-hidden group hover:border-slate-700/60 transition-all flex flex-col justify-between h-full min-h-[180px]">
      <span className="absolute top-1.5 right-2.5 text-[9px] tracking-wider text-slate-600 font-semibold font-mono uppercase">
        ADVERTISER
      </span>
      <div>
        <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-game-neon-pink block mb-1">
          {currentAd.brand}
        </span>
        <h4 className="text-base font-bold text-slate-200 mt-1 font-display group-hover:text-game-neon-pink transition-colors">
          {currentAd.title}
        </h4>
        <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">
          {currentAd.desc}
        </p>
      </div>
      <div className="mt-4 pt-3 border-t border-slate-900/60 flex items-center justify-between">
        <span className="text-[10px] text-slate-500 font-mono">AdSense Auto-Responsive Unit</span>
        <span className="text-xs font-semibold text-game-neon-pink group-hover:underline flex items-center gap-1 font-display">
          {currentAd.cta}
          <ExternalLink className="w-3 h-3" />
        </span>
      </div>
    </div>
  );
};

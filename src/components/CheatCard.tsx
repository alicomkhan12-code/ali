import React, { useState } from 'react';
import { 
  Copy, Check, Shield, ShieldAlert, ShieldCheck, Heart, 
  Car, Compass, Zap, CloudSun, Globe, Flame, Award
} from 'lucide-react';
import { motion } from 'motion/react';
import { CheatCode } from '../types';

interface CheatCardProps {
  cheat: CheatCode;
}

export const CheatCard: React.FC<CheatCardProps> = ({ cheat }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cheat.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  // Select beautiful SVG/Lucide icon based on cheat category
  const renderIcon = () => {
    const className = "w-5 h-5";
    switch (cheat.iconType) {
      case 'shield':
        return <Shield className={`${className} text-blue-400`} />;
      case 'health':
        return <Heart className={`${className} text-rose-500 fill-rose-500/20`} />;
      case 'wanted_up':
        return <ShieldAlert className={`${className} text-red-500`} />;
      case 'wanted_down':
        return <ShieldCheck className={`${className} text-emerald-500`} />;
      case 'vehicle':
        return <Car className={`${className} text-amber-400`} />;
      case 'weapon':
        return <Zap className={`${className} text-yellow-500 fill-yellow-500/10`} />;
      case 'ability':
        return <Award className={`${className} text-fuchsia-400`} />;
      case 'weather':
        return <CloudSun className={`${className} text-sky-400`} />;
      case 'gravity':
        return <Globe className={`${className} text-indigo-400`} />;
      case 'effect':
        return <Flame className={`${className} text-orange-500 fill-orange-500/10`} />;
      default:
        return <Compass className={`${className} text-slate-400`} />;
    }
  };

  const getGameLabel = (game: string) => {
    switch (game) {
      case 'GTAV':
        return { name: 'GTA V', bg: 'bg-green-500/10 text-green-400 border-green-500/30' };
      case 'GTAIV':
        return { name: 'GTA IV', bg: 'bg-orange-500/10 text-orange-400 border-orange-500/30' };
      case 'GTAVC':
        return { name: 'Vice City', bg: 'bg-pink-500/10 text-pink-400 border-pink-500/30 font-semibold' };
      default:
        return { name: 'GTA', bg: 'bg-slate-500/10 text-slate-400 border-slate-500/30' };
    }
  };

  const gameInfo = getGameLabel(cheat.game);

  // Set borders and glows base on the game
  const getGameGlow = (game: string) => {
    if (copied) return 'border-game-neon-pink border-glow-pink';
    switch (game) {
      case 'GTAVC':
        return 'hover:border-pink-500/50';
      case 'GTAV':
        return 'hover:border-green-500/50';
      case 'GTAIV':
        return 'hover:border-orange-500/50';
      default:
        return 'hover:border-slate-700';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className={`bg-[var(--color-game-card)] border border-slate-800/80 rounded-xl p-5 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group ${getGameGlow(cheat.game)}`}
    >
      {/* Visual cyber mesh/lines at the top of the card */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-slate-800 to-transparent group-hover:via-game-neon-pink transition-all duration-300" />

      <div>
        <div className="flex items-center justify-between gap-2.5 mb-3">
          <div className="flex items-center gap-2">
            <span className={`text-[10px] font-mono tracking-wider px-2 py-0.5 rounded border uppercase font-bold ${gameInfo.bg}`}>
              {gameInfo.name}
            </span>
            <span className="text-[10px] text-slate-500 font-mono tracking-wide uppercase">
              {cheat.category}
            </span>
          </div>
          <div className="p-1.5 rounded-lg bg-slate-900/60 border border-slate-800/50">
            {renderIcon()}
          </div>
        </div>

        <p className="text-xs text-slate-300 min-h-[36px] line-clamp-2 leading-relaxed mb-4">
          {cheat.description}
        </p>
      </div>

      <div className="mt-2 pt-4 border-t border-slate-900/80 flex items-center justify-between gap-3">
        {/* Digital display of cheat code */}
        <div className="flex-1 max-w-[70%]">
          <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-mono mb-1 font-semibold">
            {cheat.game === 'GTAIV' ? 'DIAL NUMBER' : 'CHEAT CODE'}
          </span>
          <span 
            className={`font-mono text-base font-bold tracking-wider px-2.5 py-1 rounded bg-[#0b0b14] border border-slate-800/80 block overflow-x-auto whitespace-nowrap select-all scrollbar-none ${
              cheat.game === 'GTAVC' ? 'text-pink-400' : cheat.game === 'GTAV' ? 'text-green-400' : 'text-orange-400'
            }`}
          >
            {cheat.code}
          </span>
        </div>

        <button
          onClick={handleCopy}
          className={`flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg text-xs font-semibold font-display transition-all duration-300 shrink-0 ${
            copied
              ? 'bg-game-neon-pink text-white font-bold border border-game-neon-pink shadow-[0_0_10px_rgba(255,0,127,0.3)]'
              : 'bg-[#1e1424]/60 border border-slate-800 hover:border-game-neon-pink text-slate-200 hover:text-game-neon-pink'
          }`}
        >
          {copied ? (
            <Check className="w-4 h-4 stroke-[3px]" />
          ) : (
            <Copy className="w-4 h-4 transition-transform group-hover:scale-110" />
          )}
        </button>
      </div>
    </motion.div>
  );
};

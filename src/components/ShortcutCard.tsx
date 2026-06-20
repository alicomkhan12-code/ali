import React, { useState } from 'react';
import { Copy, Check, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Shortcut } from '../types';
import { Kbd } from './Kbd';

interface ShortcutCardProps {
  shortcut: Shortcut;
}

export const ShortcutCard: React.FC<ShortcutCardProps> = ({ shortcut }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      const shortcutText = shortcut.keys.join(' + ');
      await navigator.clipboard.writeText(shortcutText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Windows':
        return 'bg-blue-950/40 border-blue-800 text-blue-400';
      case 'Chrome':
        return 'bg-emerald-950/40 border-emerald-800 text-emerald-400';
      case 'Explorer':
        return 'bg-amber-950/40 border-amber-800 text-amber-400';
      case 'Dev':
        return 'bg-fuchsia-950/40 border-fuchsia-800 text-fuchsia-400';
      default:
        return 'bg-slate-950 border-slate-800 text-slate-400';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className={`bg-[var(--color-game-card)] border border-slate-800/80 rounded-xl p-5 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group ${
        copied ? 'border-game-neon-blue border-glow-blue' : 'hover:border-slate-700'
      }`}
    >
      {/* Decorative background grid/glow */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#00f0ff]/10 to-transparent rounded-full filter blur-xl opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity" />

      <div>
        <div className="flex items-center justify-between gap-2.5 mb-3">
          <span className={`text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 rounded-md border ${getCategoryColor(shortcut.category)}`}>
            {shortcut.category}
          </span>
          <span className="text-[11px] text-slate-500 font-mono">ID: {shortcut.id}</span>
        </div>

        <h3 className="text-base font-bold text-slate-100 font-display group-hover:text-game-neon-blue transition-colors">
          {shortcut.name}
        </h3>
        
        <p className="text-xs text-slate-400 mt-2 min-h-[36px] line-clamp-2 leading-relaxed">
          {shortcut.description}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-900/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <Kbd keys={shortcut.keys} />

        <button
          onClick={handleCopy}
          className={`flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold font-display transition-all duration-300 self-end sm:self-auto shrink-0 ${
            copied
              ? 'bg-game-neon-blue text-game-dark font-bold'
              : 'bg-[#1a1a2e] border border-slate-800 text-slate-300 hover:border-game-neon-blue hover:text-game-neon-blue'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 stroke-[3px]" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
              <span>Copy keys</span>
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
};

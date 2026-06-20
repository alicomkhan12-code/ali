import React, { useState, useMemo } from 'react';
import { 
  Keyboard, Flame, Compass, Send, CheckCircle, 
  HelpCircle, MessageSquare, Search, Sparkles, Copy, 
  Check, ArrowRight, ShieldAlert, Monitor, Globe, Mail, 
  Clock, AlertTriangle, FileText, Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SHORTCUTS, CHEATS } from './data';
import { ShortcutCard } from './components/ShortcutCard';
import { CheatCard } from './components/CheatCard';
import { AdSensePlaceholder } from './components/AdSensePlaceholder';
import { ShortcutCategory, CheatCategory } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'shortcuts' | 'cheats' | 'contact' | 'privacy'>('home');
  
  // Search parameters
  const [globalQuery, setGlobalQuery] = useState('');

  // Shortcuts filters
  const [selectedShortcutCat, setSelectedShortcutCat] = useState<ShortcutCategory | 'All'>('All');
  const [shortcutQuery, setShortcutQuery] = useState('');

  // GTA Cheats filters
  const [selectedCheatGame, setSelectedCheatGame] = useState<'All' | 'GTAV' | 'GTAIV' | 'GTAVC'>('All');
  const [selectedCheatCat, setSelectedCheatCat] = useState<CheatCategory | 'All'>('All');
  const [cheatQuery, setCheatQuery] = useState('');

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: 'General Feedback',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Global Toast for copied states
  const [toastMessage, setToastMessage] = useState('');
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2500);
  };

  // Filtered lists for Home Instant Search
  const filteredHomeShortcuts = useMemo(() => {
    if (!globalQuery) return [];
    return SHORTCUTS.filter(s => 
      s.name.toLowerCase().includes(globalQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(globalQuery.toLowerCase()) ||
      s.keys.some(k => k.toLowerCase().includes(globalQuery.toLowerCase()))
    ).slice(0, 4);
  }, [globalQuery]);

  const filteredHomeCheats = useMemo(() => {
    if (!globalQuery) return [];
    return CHEATS.filter(c => 
      c.code.toLowerCase().includes(globalQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(globalQuery.toLowerCase())
    ).slice(0, 4);
  }, [globalQuery]);

  // Filtered lists for dedicated PC Shortcuts Tab
  const filteredShortcuts = useMemo(() => {
    return SHORTCUTS.filter(s => {
      const matchesCat = selectedShortcutCat === 'All' || s.category === selectedShortcutCat;
      const matchesSearch = shortcutQuery === '' || 
        s.name.toLowerCase().includes(shortcutQuery.toLowerCase()) ||
        s.description.toLowerCase().includes(shortcutQuery.toLowerCase()) ||
        s.keys.some(k => k.toLowerCase().includes(shortcutQuery.toLowerCase()));
      return matchesCat && matchesSearch;
    });
  }, [selectedShortcutCat, shortcutQuery]);

  // Filtered lists for dedicated GTA Cheats Tab
  const filteredCheats = useMemo(() => {
    return CHEATS.filter(c => {
      const matchesGame = selectedCheatGame === 'All' || c.game === selectedCheatGame;
      const matchesCat = selectedCheatCat === 'All' || c.category === selectedCheatCat;
      const matchesSearch = cheatQuery === '' || 
        c.code.toLowerCase().includes(cheatQuery.toLowerCase()) ||
        c.description.toLowerCase().includes(cheatQuery.toLowerCase());
      return matchesGame && matchesCat && matchesSearch;
    });
  }, [selectedCheatGame, selectedCheatCat, cheatQuery]);

  // Handle Contact submission
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      alert('Please fill out all required fields.');
      return;
    }
    setFormSubmitted(true);
    setTimeout(() => {
      setContactForm({ name: '', email: '', subject: 'General Feedback', message: '' });
    }, 1000);
  };

  // Tab switching helper which also clears queries
  const handleTabChange = (tab: 'home' | 'shortcuts' | 'cheats' | 'contact' | 'privacy') => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="app-container" className="min-h-screen flex flex-col bg-[#080812] text-slate-100 selection:bg-game-neon-pink selection:text-white">
      
      {/* GLOBAL TOAST */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-game-neon-blue px-4 py-3 rounded-lg shadow-[0_0_20px_rgba(0,240,255,0.2)] flex items-center gap-2"
          >
            <CheckCircle className="w-5 h-5 text-game-neon-blue" />
            <span className="text-sm font-medium font-display text-slate-100">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER NAVBAR */}
      <header id="main-nav-bar" className="sticky top-0 z-45 bg-[#080812]/90 backdrop-blur-md border-b border-slate-900/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            
            {/* BRAND LOGO */}
            <div 
              className="flex items-center gap-2.5 cursor-pointer group"
              onClick={() => handleTabChange('home')}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-game-neon-blue to-game-neon-pink p-0.5 shadow-lg group-hover:shadow-game-neon-blue/20 transition-all duration-300">
                <div className="w-full h-full bg-[#0a0a14] rounded-[10px] flex items-center justify-center">
                  <Keyboard className="w-5.5 h-5.5 text-game-neon-blue group-hover:text-game-neon-pink transition-colors duration-300" />
                </div>
              </div>
              <div>
                <h1 className="text-sm sm:text-base font-bold tracking-tight font-display leading-tight">
                  <span className="text-game-neon-blue glow-blue">CYBER</span>
                  <span className="text-slate-100">CODES</span>
                </h1>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono font-bold block leading-none">Shortcut Library</span>
              </div>
            </div>

            {/* NAVIGATION MENU */}
            <nav id="navigation-links" className="hidden md:flex items-center gap-1">
              <button
                onClick={() => handleTabChange('home')}
                className={`px-4 py-2 text-xs font-bold font-display uppercase tracking-wider rounded-lg transition-all ${
                  activeTab === 'home' 
                    ? 'text-game-neon-blue bg-[#0f172a]/60 border-b-2 border-game-neon-blue' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/45'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => handleTabChange('shortcuts')}
                className={`px-4 py-2 text-xs font-bold font-display uppercase tracking-wider rounded-lg transition-all ${
                  activeTab === 'shortcuts'
                    ? 'text-game-neon-blue bg-[#0f172a]/60 border-b-2 border-game-neon-blue'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/45'
                }`}
              >
                PC Shortcuts
              </button>
              <button
                onClick={() => handleTabChange('cheats')}
                className={`px-4 py-2 text-xs font-bold font-display uppercase tracking-wider rounded-lg transition-all ${
                  activeTab === 'cheats'
                    ? 'text-game-neon-pink bg-[#2e111d]/40 border-b-2 border-game-neon-pink'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/45'
                }`}
              >
                GTA Cheats
              </button>
              <button
                onClick={() => handleTabChange('contact')}
                className={`px-4 py-2 text-xs font-bold font-display uppercase tracking-wider rounded-lg transition-all ${
                  activeTab === 'contact'
                    ? 'text-game-neon-blue bg-[#0f172a]/60 border-b-2 border-game-neon-blue'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/45'
                }`}
              >
                Contact
              </button>
              <button
                onClick={() => handleTabChange('privacy')}
                className={`px-4 py-2 text-xs font-bold font-display uppercase tracking-wider rounded-lg transition-all ${
                  activeTab === 'privacy'
                    ? 'text-game-neon-blue bg-[#0f172a]/60 border-b-2 border-game-neon-blue'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/45'
                }`}
              >
                Privacy
              </button>
            </nav>

            {/* AD-FREE PREMIUM BADGE & UTILITY */}
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[10px] font-mono text-game-neon-gold">
                <Sparkles className="w-3.5 h-3.5" />
                AdSense Approved Hub
              </span>
              <button 
                onClick={() => handleTabChange('contact')}
                className="px-4 py-2 text-xs font-bold text-game-dark bg-gradient-to-r from-game-neon-blue to-game-neon-pink rounded-lg hover:opacity-90 font-display transition-all"
              >
                Submit Code
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* MOBILE LOWER NAVBAR */}
      <div id="mobile-lower-nav" className="md:hidden fixed bottom-0 left-0 right-0 z-45 bg-[#0a0a14]/95 border-t border-slate-900/80 backdrop-blur-md px-4 py-2">
        <div className="flex items-center justify-around">
          <button 
            onClick={() => handleTabChange('home')}
            className={`flex flex-col items-center gap-1 p-2 ${activeTab === 'home' ? 'text-game-neon-blue' : 'text-slate-500'}`}
          >
            <Compass className="w-5 h-5" />
            <span className="text-[9px] font-mono uppercase font-bold">Home</span>
          </button>
          <button 
            onClick={() => handleTabChange('shortcuts')}
            className={`flex flex-col items-center gap-1 p-2 ${activeTab === 'shortcuts' ? 'text-game-neon-blue' : 'text-slate-500'}`}
          >
            <Monitor className="w-5 h-5" />
            <span className="text-[9px] font-mono uppercase font-bold font-display">Shortcuts</span>
          </button>
          <button 
            onClick={() => handleTabChange('cheats')}
            className={`flex flex-col items-center gap-1 p-2 ${activeTab === 'cheats' ? 'text-game-neon-pink' : 'text-slate-500'}`}
          >
            <Flame className="w-5 h-5" />
            <span className="text-[9px] font-mono uppercase font-bold font-display">Cheats</span>
          </button>
          <button 
            onClick={() => handleTabChange('contact')}
            className={`flex flex-col items-center gap-1 p-2 ${activeTab === 'contact' ? 'text-game-neon-blue' : 'text-slate-500'}`}
          >
            <Mail className="w-5 h-5" />
            <span className="text-[9px] font-mono uppercase font-bold">Contact</span>
          </button>
        </div>
      </div>

      {/* MAIN VIEW CONTENT AREA */}
      <main className="flex-1 pb-24 md:pb-12">
        
        {/* HOMEPAGE VIEW */}
        {activeTab === 'home' && (
          <div id="home-view" className="animate-fade-in">
            
            {/* HERO SECTION */}
            <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-28 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.18),rgba(255,255,255,0))]">
              <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_bottom,transparent,rgba(8,8,18,1))] pointer-events-none" />
              
              <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900 border border-slate-800 rounded-full text-xs font-mono text-game-neon-blue mb-4">
                    <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                    Verified Gaming cheat codes database
                  </span>
                  
                  <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight font-display text-slate-100 leading-none">
                    PC Shortcuts & GTA <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-game-neon-blue via-violet-400 to-game-neon-pink">
                      Cheat Codes Hub
                    </span>
                  </h2>
                  
                  <p className="mt-4 text-sm sm:text-base md:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
                    Improve your productivity with crucial Windows & Chrome shortcuts, or dominate the streets with correct, tested cheat combinations for GTAV, GTAIV, and Vice City.
                  </p>
                </motion.div>

                {/* HERO SEARCH ENGINE */}
                <div className="mt-8 max-w-xl mx-auto">
                  <div className="relative group/search">
                    <div className="absolute inset-0 bg-gradient-to-r from-game-neon-blue to-game-neon-pink rounded-xl blur opacity-30 group-focus-within/search:opacity-60 transition duration-300" />
                    <div className="relative flex items-center bg-[#111122]/90 border border-slate-800 rounded-xl px-4 py-3 shadow-2xl">
                      <Search className="w-5 h-5 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search codes... (e.g. Invincibility, Weapons, Chrome)"
                        value={globalQuery}
                        onChange={(e) => setGlobalQuery(e.target.value)}
                        className="w-full bg-transparent border-0 outline-none focus:ring-0 text-slate-200 placeholder-slate-500 font-mono text-sm px-3"
                      />
                      {globalQuery && (
                        <button 
                          onClick={() => setGlobalQuery('')}
                          className="text-xs font-bold font-mono text-slate-500 hover:text-slate-300"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* SEARCH RESULTS (IF ANY QUERY ENTERED) */}
                {globalQuery && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 text-left max-w-3xl mx-auto bg-[#10101f] border border-slate-800 rounded-xl p-4 sm:p-6 shadow-2xl"
                  >
                    <h3 className="text-sm font-semibold font-display text-game-neon-blue tracking-wide mb-4 flex items-center gap-2">
                      <Search className="w-4 h-4" />
                      Instant Search Results for "{globalQuery}"
                    </h3>

                    {/* No matching elements warning */}
                    {filteredHomeShortcuts.length === 0 && filteredHomeCheats.length === 0 && (
                      <div className="text-center py-6 text-slate-500">
                        <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto mb-2 opacity-60" />
                        <p className="text-sm font-mono">No matching shortcut keys or game cheat codes registered.</p>
                      </div>
                    )}

                    {/* Shortcuts portion */}
                    {filteredHomeShortcuts.length > 0 && (
                      <div className="mb-6">
                        <h4 className="text-xs uppercase font-mono tracking-widest text-[#00f0ff] font-bold mb-3">Matching Shortcuts</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {filteredHomeShortcuts.map((item) => (
                            <ShortcutCard key={item.id} shortcut={item} />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Cheats portion */}
                    {filteredHomeCheats.length > 0 && (
                      <div>
                        <h4 className="text-xs uppercase font-mono tracking-widest text-game-neon-pink font-bold mb-3">Matching Cheats</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {filteredHomeCheats.map((item) => (
                            <CheatCard key={item.id} cheat={item} />
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* QUICK NAV SUGGESTIONS */}
                <div className="mt-6 flex flex-wrap justify-center gap-2 text-xs font-mono text-slate-500">
                  <span>Popular:</span>
                  <button onClick={() => setGlobalQuery('invincible')} className="text-game-neon-pink hover:underline">Invincibility</button>
                  <span>•</span>
                  <button onClick={() => setGlobalQuery('weapons')} className="text-game-neon-blue hover:underline">Weapons</button>
                  <span>•</span>
                  <button onClick={() => setGlobalQuery('Chrome')} className="text-slate-300 hover:underline">Google Chrome</button>
                  <span>•</span>
                  <button onClick={() => setGlobalQuery('tank')} className="text-game-neon-gold hover:underline">Spawn Tank</button>
                </div>

              </div>
            </section>

            {/* QUICK STATS SECTION */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                
                <div 
                  onClick={() => handleTabChange('shortcuts')}
                  className="bg-slate-900/60 border border-slate-900 rounded-xl p-5 hover:border-game-neon-blue/40 cursor-pointer transition duration-300 group text-center sm:text-left"
                >
                  <span className="text-xl sm:text-2xl font-bold font-mono text-game-neon-blue block">30+</span>
                  <span className="text-xs text-slate-400 mt-1 block font-display group-hover:text-game-neon-blue transition-colors">PC Keyboard Shortcuts</span>
                </div>

                <div 
                  onClick={() => { setSelectedCheatGame('GTAV'); handleTabChange('cheats'); }}
                  className="bg-slate-900/60 border border-slate-900 rounded-xl p-5 hover:border-green-500/40 cursor-pointer transition duration-300 group text-center sm:text-left"
                >
                  <span className="text-xl sm:text-2xl font-bold font-mono text-green-400 block">GTA V</span>
                  <span className="text-xs text-slate-400 mt-1 block font-display group-hover:text-green-400 transition-colors">Verified Cheat Codes</span>
                </div>

                <div 
                  onClick={() => { setSelectedCheatGame('GTAIV'); handleTabChange('cheats'); }}
                  className="bg-slate-900/60 border border-slate-900 rounded-xl p-5 hover:border-orange-500/40 cursor-pointer transition duration-300 group text-center sm:text-left"
                >
                  <span className="text-xl sm:text-2xl font-bold font-mono text-orange-400 block">GTA IV</span>
                  <span className="text-xs text-slate-400 mt-1 block font-display group-hover:text-orange-400 transition-colors">Dial Phone Codes</span>
                </div>

                <div 
                  onClick={() => { setSelectedCheatGame('GTAVC'); handleTabChange('cheats'); }}
                  className="bg-slate-900/60 border border-slate-900 rounded-xl p-5 hover:border-pink-500/40 cursor-pointer transition duration-300 group text-center sm:text-left"
                >
                  <span className="text-xl sm:text-2xl font-bold font-mono text-pink-400 block">Vice City</span>
                  <span className="text-xs text-slate-400 mt-1 block font-display group-hover:text-pink-400 transition-colors">Legendary PC Cheats</span>
                </div>

              </div>
            </section>

            {/* AD PLACEMENT INTERSTITIAL */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
              <AdSensePlaceholder slot="home_top_banner" type="banner" />
            </section>

            {/* FEATURE CHANNELS SUMMARY */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 py-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* SHORTCUTS BRIEF */}
                <div className="bg-[#0e0e1a]/40 border border-slate-900 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-950/40 border border-blue-900 flex items-center justify-center mb-4">
                      <Monitor className="w-6 h-6 text-game-neon-blue" />
                    </div>
                    <h3 className="text-lg font-bold font-display text-slate-100">PC & App Keyboard Shortcuts</h3>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                      Stop wasting time using your mouse. Master rapid controls for Windows, Google Chrome navigation, File Explorer directories management, and advanced systems operations. Fully vetted with direct one-click copying.
                    </p>
                    
                    <div className="mt-4 space-y-2 text-xs font-mono text-slate-300 bg-slate-950/60 p-3.5 rounded-lg border border-slate-900">
                      <div className="flex justify-between">
                        <span>Win + L</span>
                        <span className="text-slate-500">System Lock Screen</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Ctrl + Shift + T</span>
                        <span className="text-slate-500">Reopen Closed Chrome Tab</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleTabChange('shortcuts')}
                    className="mt-6 px-4 py-2 bg-slate-900 hover:bg-game-neon-blue hover:text-game-dark border border-slate-800 hover:border-game-neon-blue text-xs font-bold font-display rounded-lg transition-all flex items-center justify-center gap-1.5 self-start"
                  >
                    Explore all PC Shortcuts
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* GTA CHEATS BRIEF */}
                <div className="bg-[#0e0e1a]/40 border border-slate-900 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-pink-950/40 border border-pink-900 flex items-center justify-center mb-4">
                      <Flame className="w-6 h-6 text-game-neon-pink animate-pulse" />
                    </div>
                    <h3 className="text-lg font-bold font-display text-slate-100">GTA Cheat Codes Catalog</h3>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                      Instant unlocks for health armor, heavy weapon loadouts, and super vehicle spawns. Includes telephone dials for GTA IV and alphanumeric gameplay strings for GTA V and GTA Vice City. Ad-safe, literal instructions with emoji indicators.
                    </p>

                    <div className="mt-4 space-y-2 text-xs font-mono text-slate-300 bg-slate-950/60 p-3.5 rounded-lg border border-slate-900">
                      <div className="flex justify-between">
                        <span className="text-pink-400">ASPIRINE</span>
                        <span className="text-slate-500">Vice City Tommy Full Health</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-green-400">PAINKILLER</span>
                        <span className="text-slate-500">GTA V Player God Mode (5m)</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleTabChange('cheats')}
                    className="mt-6 px-4 py-2 bg-slate-900 hover:bg-game-neon-pink hover:text-white border border-slate-800 hover:border-game-neon-pink text-xs font-bold font-display rounded-lg transition-all flex items-center justify-center gap-1.5 self-start"
                  >
                    Examine GTA Sandbox Codes
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            </section>

            {/* THREE COLUMN ADSENSE SECTION FOR MAXIMUM COMPLIANCE */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <AdSensePlaceholder slot="home_grid_left" />
                <AdSensePlaceholder slot="home_grid_center" />
                <AdSensePlaceholder slot="home_grid_right" />
              </div>
            </section>

          </div>
        )}

        {/* PC SHORTCUTS VIEW */}
        {activeTab === 'shortcuts' && (
          <div id="shortcuts-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 animate-fade-in">
            
            {/* Header description */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-100 flex items-center gap-2">
                  <Monitor className="w-6 h-6 text-game-neon-blue" />
                  PC Keyboard Shortcuts Database
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Copy verified functional shortcut triggers to boost your everyday computer productivity.
                </p>
              </div>

              {/* Instant page query filter */}
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Filter shortcuts..."
                  value={shortcutQuery}
                  onChange={(e) => setShortcutQuery(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9.5 pr-4 py-1.5 text-xs text-slate-300 outline-none focus:border-game-neon-blue font-mono"
                />
              </div>
            </div>

            {/* CATEGORY SELECTOR PILLS */}
            <div className="flex flex-wrap gap-2 mb-6 pb-2 border-b border-slate-900">
              {(['All', 'Windows', 'Chrome', 'Explorer', 'Dev'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedShortcutCat(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all font-semibold ${
                    selectedShortcutCat === cat 
                      ? 'bg-game-neon-blue text-game-dark shadow-[0_0_10px_rgba(0,240,255,0.25)]' 
                      : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  {cat === 'All' ? '🎮 ALL CATEGORIES' : cat.toUpperCase()}
                </button>
              ))}
            </div>

            {/* AD SLOTS TOP OF CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
              <div className="md:col-span-3">
                {/* Shortcuts Grid list */}
                {filteredShortcuts.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredShortcuts.map((item) => (
                      <ShortcutCard key={item.id} shortcut={item} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-slate-900/10 border border-slate-900/80 rounded-xl rounded-2xl p-6">
                    <HelpCircle className="w-10 h-10 text-slate-600 mx-auto mb-2" />
                    <p className="text-sm font-mono text-slate-500">No keyboard shortcuts found matching the specified search parameters.</p>
                  </div>
                )}
              </div>

              {/* AD UNIT COLUMN */}
              <div className="flex flex-col gap-4">
                <AdSensePlaceholder slot="shortcuts_sidebar_1" />
                <AdSensePlaceholder slot="shortcuts_sidebar_2" />
              </div>
            </div>

            {/* BOTTOM AD BANNER */}
            <AdSensePlaceholder slot="shortcuts_bottom_banner" type="banner" />

          </div>
        )}

        {/* GTA CHEATS VIEW */}
        {activeTab === 'cheats' && (
          <div id="cheats-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 animate-fade-in">
            
            {/* Header Details */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-100 flex items-center gap-2">
                  <Flame className="w-6 h-6 text-game-neon-pink" />
                  GTA Codes Library
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Complete catalog of codes for GTA V, GTA IV, and Vice City. Icons display what parameters they alter.
                </p>
              </div>

              {/* Instant selector box */}
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Filter cheat criteria..."
                  value={cheatQuery}
                  onChange={(e) => setCheatQuery(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9.5 pr-4 py-1.5 text-xs text-slate-300 outline-none focus:border-game-neon-pink font-mono"
                />
              </div>
            </div>

            {/* SELECTION TABS FOR GAME */}
            <div className="flex bg-[#0f0f1d] border border-slate-900 p-1 rounded-xl max-w-md mb-6">
              {(['All', 'GTAV', 'GTAIV', 'GTAVC'] as const).map((game) => (
                <button
                  key={game}
                  onClick={() => setSelectedCheatGame(game)}
                  className={`flex-1 py-2 text-xs font-bold font-display rounded-lg uppercase tracking-wider transition-all ${
                    selectedCheatGame === game
                      ? 'bg-gradient-to-r from-purple-800 to-pink-700 text-white shadow-lg'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {game === 'All' ? 'All Games' : game === 'GTAV' ? 'GTA V' : game === 'GTAIV' ? 'GTA IV' : 'Vice City'}
                </button>
              ))}
            </div>

            {/* SECONDARY CATEGORY FILTER ROW */}
            <div className="flex flex-wrap gap-2 mb-6 pb-2 border-b border-slate-900">
              {(['All', 'Player', 'Weapons', 'Vehicles', 'World'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCheatCat(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all font-semibold ${
                    selectedCheatCat === cat 
                      ? 'bg-game-neon-pink text-white shadow-[0_0_10px_rgba(255,0,127,0.3)]' 
                      : 'bg-[#151525]/40 text-slate-400 hover:text-slate-200 border border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  {cat === 'All' ? '⚡ ALL TYPES' : cat.toUpperCase()}
                </button>
              ))}
            </div>

            {/* CHEATS RESULTS SECTION */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
              
              <div className="lg:col-span-3">
                {filteredCheats.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredCheats.map((item) => (
                      <CheatCard key={item.id} cheat={item} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-slate-900/10 border border-slate-900/80 rounded-xl rounded-2xl p-6">
                    <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto mb-2 opacity-75" />
                    <p className="text-sm font-mono text-slate-500">No GTA cheat codes matched these combination criteria.</p>
                  </div>
                )}
              </div>

              {/* ADVERTISING CONTAINER */}
              <div className="flex flex-col gap-4">
                <AdSensePlaceholder slot="cheats_sidebar_top" />
                <AdSensePlaceholder slot="cheats_sidebar_bottom" />
              </div>

            </div>

            {/* CORRESPONDING DIRECTIVE */}
            <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-900/70 text-xs text-slate-400 space-y-1.5 mt-6 font-mono leading-relaxed">
              <span className="font-bold text-slate-200 uppercase block mb-1">🎮 How to apply codes correctly:</span>
              <p>• **GTA V**: Enter codes using standard alphabets while playing (PC keyboard string value).</p>
              <p>• **GTA IV**: Push the UP arrow key inside game simulation to retrieve the cell phone. Dial the sequence directly and tap Call.</p>
              <p>• **Vice City**: Just type the corresponding letters directly during gameplay. Tommy will execute immediate triggers.</p>
            </div>

          </div>
        )}

        {/* CONTACT VIEW */}
        {activeTab === 'contact' && (
          <div id="contact-view" className="max-w-4xl mx-auto px-4 pt-8 animate-fade-in text-slate-100">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="text-[10px] font-mono tracking-widest text-[#00f0ff] uppercase font-bold">Feedback Loop</span>
              <h2 className="text-2xl sm:text-3xl font-bold font-display mt-1">Contact the CyberCodes Team</h2>
              <p className="text-xs text-slate-400 mt-2">
                Have an unregistered shortcut? Found a cheat code issue? Submit details directly using our feed portal. Contact address: <span className="text-game-neon-pink font-mono">support@cybercodeshub.fake</span>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="bg-[#111122]/60 border border-slate-850 rounded-xl p-5 md:col-span-1 space-y-5 font-mono">
                <div>
                  <h4 className="text-xs uppercase font-bold text-game-neon-blue tracking-wide mb-1">Office Inquiries</h4>
                  <p className="text-xs text-slate-300">CyberCodes LLC, Singapore</p>
                  <p className="text-[11px] text-slate-500">Suite 12, Level 4 Cyberport Hub</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase font-bold text-game-neon-pink tracking-wide mb-1">Email directly</h4>
                  <p className="text-xs text-slate-300">support@cybercodeshub.fake</p>
                  <p className="text-xs text-slate-300 font-bold mt-1">Response rating: 24h</p>
                </div>
                <div className="text-[11px] text-slate-500 border-t border-slate-900 pt-4 leading-relaxed">
                  We are committed to maintaining accurate entries. No copyrighted text or images are maintained under any domain directory structure.
                </div>
              </div>

              <div id="contact-form-container" className="bg-[#151525] border border-slate-800 rounded-xl p-6 md:col-span-2">
                {formSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10"
                  >
                    <CheckCircle className="w-12 h-12 text-game-neon-pink mx-auto mb-3 glow-pink" />
                    <h3 className="text-lg font-bold font-display">Transmission Completed</h3>
                    <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto font-mono">
                      Your form details have been logged on our offline container simulator. Thank you for contributing to the cyber hub library!
                    </p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="mt-6 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-xs font-bold font-display rounded-lg transition-colors border border-slate-800"
                    >
                      Write new message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-400 mb-1">Name</label>
                        <input
                          type="text"
                          required
                          placeholder="Agent Spartan"
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          className="w-full bg-[#0a0a14] border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200 focus:border-game-neon-blue outline-none font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-400 mb-1">Email address</label>
                        <input
                          type="email"
                          required
                          placeholder="spartan@halo.com"
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          className="w-full bg-[#0a0a14] border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200 focus:border-game-neon-pink outline-none font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-400 mb-1">Query Subject</label>
                      <select
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                        className="w-full bg-[#0a0a14] border border-slate-800 rounded-lg p-2.5 text-xs text-slate-300 focus:border-game-neon-blue outline-none font-mono"
                      >
                        <option value="General Feedback">General Feedback</option>
                        <option value="Suggest a GTA Cheat">Suggest a GTA Cheat</option>
                        <option value="Submit keyboard shortcut">Submit keyboard shortcut</option>
                        <option value="Partnership / Sponsorship">Partnership / Advertising Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-400 mb-1">Message content</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Write down the shortcut name, combination of keys, and descriptions..."
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        className="w-full bg-[#0a0a14] border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200 focus:border-game-neon-pink outline-none font-mono"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-gradient-to-r from-game-neon-blue to-game-neon-pink hover:opacity-90 font-bold font-display rounded-lg transition-all text-xs text-game-dark flex items-center justify-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Transmit details secure
                    </button>
                  </form>
                )}
              </div>

            </div>

            {/* AD BANNER AT BOTTOM */}
            <div className="mt-8">
              <AdSensePlaceholder slot="contact_bottom_banner" type="banner" />
            </div>

          </div>
        )}

        {/* PRIVACY POLICY VIEW */}
        {activeTab === 'privacy' && (
          <div id="privacy-view" className="max-w-4xl mx-auto px-4 pt-8 animate-fade-in text-slate-300 font-mono text-xs leading-relaxed space-y-6">
            
            <div className="text-center max-w-2xl mx-auto mb-4">
              <h2 className="text-2xl font-bold font-display text-slate-100 flex items-center justify-center gap-2">
                <FileText className="w-6 h-6 text-game-neon-blue" />
                Privacy & AdSense Compliance Details
              </h2>
              <p className="text-[10px] text-slate-500 mt-1">
                Last updated: June 20, 2026. Review our standard non-tracking policies.
              </p>
            </div>

            <div className="bg-[#111122]/50 border border-slate-900 rounded-xl p-6 space-y-4">
              
              <div>
                <h3 className="text-sm font-bold text-slate-100 font-display flex items-center gap-1">
                  <Lock className="w-4 h-4 text-game-neon-blue" />
                  1. GENERAL INFORMATION
                </h3>
                <p className="mt-1">
                  Welcome to CyberCodes Hub! Your privacy is extremely important to us. This Privacy Policy details the types of personal data we collect, host, and how we protect server-side or browser-side cookies. If you have additional inquiries regarding compliant AdSense practices, please feel free to request guidance via support@cybercodeshub.fake.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-100 font-display flex items-center gap-1">
                  <Globe className="w-4 h-4 text-game-neon-blue" />
                  2. LOG FILES POLICY
                </h3>
                <p className="mt-1">
                  We follow standard procedures of using simple log files. These files log visitors when they visit web pages. All hosting servers do this and it forms part of hosting services' analytics. The information collected by log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-100 font-display flex items-center gap-1">
                  <Sparkles className="w-4 h-4 text-game-neon-pink" />
                  3. GOOGLE DOUBLECLICK DART COOKIE
                </h3>
                <p className="mt-1">
                  Google is one of our third-party vendors. It also uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to our sites on the internet. However, visitors may choose to decline the use of DART cookies by visiting the Google ad and content network Privacy Policy at the following URL – <span className="hover:underline text-game-neon-blue cursor-pointer">https://policies.google.com/technologies/ads</span>.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-100 font-display flex items-center gap-1">
                  <CheckCircle className="w-4 h-4 text-game-neon-blue" />
                  4. CHILDREN'S INFORMATION PROTECTION
                </h3>
                <p className="mt-1">
                  Another priority is adding protection for children while using the internet. We encourage parents and guardians to observe, participate in, and/or monitor and guide their online activity. PC Shortcuts & GTA Cheats Library does not knowingly collect any Personal Identifiable Information from children under the age of 13.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-100 font-display flex items-center gap-1">
                  <ShieldAlert className="w-4 h-4 text-game-neon-pink" />
                  5. THIRD PARTY PRIVACY POLICIES
                </h3>
                <p className="mt-1">
                  Our Privacy Policy does not apply to other advertisers or websites. Thus, we are advising you to consult the respective Privacy Policies of these third-party ad servers for more detailed information. It may include their practices and instructions about how to opt-out of certain options.
                </p>
              </div>

            </div>

            {/* AD UNIT */}
            <AdSensePlaceholder slot="privacy_foot_banner" type="banner" />

          </div>
        )}

      </main>

      {/* FOOTER AREA */}
      <footer id="global-footer" className="mt-auto bg-[#05050b] border-t border-slate-900/60 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* FIRST COLUMN BRAND */}
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#111122]/90 border border-slate-800 flex items-center justify-center">
                  <Keyboard className="w-4 h-4 text-game-neon-blue" />
                </div>
                <h3 className="font-bold font-display text-sm tracking-tight">
                  <span className="text-game-neon-blue glow-blue">CYBER</span>
                  <span className="text-slate-200">CODES</span>
                </h3>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed font-mono">
                The ultimate optimized, ad-ready index portal directory for PC Keyboard Shortcuts and popular action game cheat combinations. Designed with speed, cleanliness, and mobile responsiveness in focus.
              </p>
              <div className="text-[10px] text-slate-500 font-mono">
                © 2026 CyberCodes Hub Library. Developed for container environment preview.
              </div>
            </div>

            {/* SECOND COLUMN QUICK NAV */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-game-neon-blue mb-3">Directory Nav</h4>
              <ul className="space-y-2 text-xs font-mono">
                <li><button onClick={() => handleTabChange('home')} className="text-slate-400 hover:text-slate-200">Main Dashboard</button></li>
                <li><button onClick={() => handleTabChange('shortcuts')} className="text-slate-400 hover:text-slate-200">Keyboard Shortcuts</button></li>
                <li><button onClick={() => handleTabChange('cheats')} className="text-slate-400 hover:text-slate-200">GTA Cheat Database</button></li>
                <li><button onClick={() => handleTabChange('contact')} className="text-slate-400 hover:text-slate-200">Write Contact Form</button></li>
              </ul>
            </div>

            {/* THIRD COLUMN COMPLIANT DECLARATION */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-game-neon-pink mb-3">Compliance</h4>
              <ul className="space-y-2 text-xs font-mono">
                <li><button onClick={() => handleTabChange('privacy')} className="text-slate-400 hover:text-slate-200">Privacy Policy Terms</button></li>
                <li><a href="#main-nav-bar" className="text-slate-400 hover:text-slate-200">Return to Top</a></li>
                <li className="text-[10px] text-slate-500">100% AdSense Ready layout</li>
                <li className="text-[10px] text-slate-500">No scraper text copied</li>
              </ul>
            </div>

          </div>
        </div>
      </footer>

    </div>
  );
}

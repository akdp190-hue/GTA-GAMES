import { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Search } from 'lucide-react';
import { useAppStore } from '../store';
import { gamesData } from '../data';

export function Home() {
  const navigate = useNavigate();
  const profile = useAppStore(state => state.profile);
  
  const [activeIndex, setActiveIndex] = useState(4); // Default to GTA VI at index 4
  const containerRef = useRef<HTMLDivElement>(null);

  if (!profile) return null;

  // Custom order: SA, VC, VCS, LCS, VI, V, IV, III
  const allGames = [
    gamesData.find(g => g.id === 'gta-sa')!,
    gamesData.find(g => g.id === 'gta-vc')!,
    gamesData.find(g => g.id === 'gta-vcs')!,
    gamesData.find(g => g.id === 'gta-lcs')!,
    gamesData.find(g => g.id === 'gta-vi')!,
    gamesData.find(g => g.id === 'gta-v')!,
    gamesData.find(g => g.id === 'gta-iv')!,
    gamesData.find(g => g.id === 'gta-iii')!,
  ];
  const activeGame = allGames[activeIndex] || allGames[4];

  useEffect(() => {
    const scrollToDefault = () => {
      if (containerRef.current) {
        // 200px interval
        containerRef.current.scrollTo({
          left: 4 * 200,
          behavior: 'instant'
        });
      }
    };
    
    scrollToDefault();
    // Fallbacks to ensure it snaps instantly after initial layout/paint
    requestAnimationFrame(() => {
      requestAnimationFrame(scrollToDefault);
    });
    setTimeout(scrollToDefault, 50);
  }, []);

  const handleScroll = () => {
    if (!containerRef.current) return;
    const scrollLeft = containerRef.current.scrollLeft;
    // 200px interval
    const index = Math.round(scrollLeft / 200);
    const safeIndex = Math.max(0, Math.min(index, allGames.length - 1));
    if (safeIndex !== activeIndex) {
      setActiveIndex(safeIndex);
    }
  };

  const scrollToItem = (index: number) => {
    if (!containerRef.current) return;
    containerRef.current.scrollTo({
      left: index * 200,
      behavior: 'smooth'
    });
  };

  return (
    <div className="h-full bg-white flex flex-col overflow-hidden">
      {/* Header Area */}
      <div className="bg-gradient-to-br from-[#3B2FA5] via-[#4F46E5] to-[#2563EB] px-6 pt-8 pb-12 relative shrink-0">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="relative z-10 flex items-center justify-between mb-6">
          <button onClick={() => navigate('/profile')} className="flex items-center space-x-3 text-left focus:outline-none">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 p-1">
              <img 
                src={profile.avatarId.startsWith('http') || profile.avatarId.startsWith('data:') || profile.avatarId.startsWith('/') ? profile.avatarId : `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.avatarId}&backgroundColor=transparent`} 
                alt="avatar" 
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div>
              <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest leading-tight">WELCOME BACK</p>
              <p className="text-white font-black text-lg leading-tight mt-0.5">{profile.handle}</p>
            </div>
          </button>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => navigate('/search')}
              className="w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white transition-colors"
            >
              <Search className="w-5 h-5 text-white" />
            </button>
            <button 
              onClick={() => navigate('/favorites')}
              className="w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white transition-colors"
            >
              <Heart className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <div className="relative z-10 mb-2">
          <h1 className="font-title text-3xl font-bold text-white leading-tight tracking-tight uppercase">
            ALL GTA Games <br/>
            <span className="font-sans text-white/80 font-medium tracking-normal text-2xl capitalize">Latest Cheats Codes</span>
          </h1>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 64 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="h-1.5 bg-[#2563EB] rounded-full mt-4" 
          />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-t-[30px] pt-6 -mt-6 relative z-20 shadow-[0_-8px_20px_rgba(0,0,0,0.08)] flex-1 flex flex-col overflow-hidden">
        
        {/* Trending Title */}
        <div className="px-6 mb-4 shrink-0">
          <h2 className="font-title text-2xl font-bold text-[#111827] text-left">Trending</h2>
        </div>

        {/* Carousel Container */}
        <div className="relative w-full shrink-0">
          <div 
            ref={containerRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory items-center [&::-webkit-scrollbar]:hidden py-4"
            style={{ 
              paddingLeft: 'calc(50% - 100px)',
              paddingRight: 'calc(50% - 100px)'
            }}
          >
            {allGames.map((game, i) => {
              const isActive = i === activeIndex;
              return (
                <div 
                  key={game.id} 
                  onClick={() => {
                    if (isActive) {
                      navigate(`/game/${game.id}`);
                    } else {
                      scrollToItem(i);
                    }
                  }}
                  className="shrink-0 snap-center py-2 cursor-pointer outline-none tap-highlight-transparent w-[200px] flex justify-center items-center"
                >
                  <motion.div 
                    animate={{ 
                      scale: isActive ? 1.0 : 0.85,
                      opacity: isActive ? 1 : 0.5
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className={`shrink-0 w-[210px] h-[300px] rounded-[26px] p-[2px] transition-shadow duration-300 ${
                      isActive 
                        ? 'bg-gradient-to-br from-[#111827] via-[#1E3A8A] to-[#111827] shadow-[0_0_40px_rgba(147,51,234,0.55)]' 
                        : 'bg-transparent shadow-none border border-gray-200'
                    }`}
                  >
                    <div className="w-full h-full rounded-[24px] overflow-hidden bg-[#0A0A1A] relative">
                      <img 
                        src={game.coverUrl} 
                        className={`w-full h-full object-cover transition-all duration-500 ${
                          isActive ? 'opacity-95 mix-blend-normal' : 'opacity-80 mix-blend-luminosity grayscale-[40%]'
                        }`} 
                        alt={game.name} 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A1A] via-transparent to-transparent opacity-60" />
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Game Info */}
        <div className="w-[90%] mx-auto flex flex-col items-center flex-1 justify-start pb-4">
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeGame.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center w-full mt-[16px]"
            >
              <h3 className="font-title text-2xl sm:text-[28px] font-bold text-[#111827] text-center tracking-tight leading-tight break-words">
                {activeGame.name}
              </h3>
              <p className="font-sans text-[#6B7280] text-[14px] font-normal text-center mt-[8px] w-full max-w-[300px]">
                {activeGame.shortDescription}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

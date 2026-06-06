import { Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Game } from '../types';
import { useAppStore } from '../store';
import { cn } from '../lib/utils';
import React from 'react';

export function GameCard({ game, index }: { game: Game; index: number; key?: React.Key }) {
  const navigate = useNavigate();
  const toggleFavorite = useAppStore(state => state.toggleFavorite);
  const favorites = useAppStore(state => state.favorites);
  
  const isFavorite = favorites.includes(game.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: 0.05 }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => navigate(`/game/${game.id}`)}
      className="relative w-[90%] mx-auto bg-white rounded-[30px] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-gray-100 flex flex-col h-[300px] cursor-pointer"
    >
      <div className="relative h-[170px] w-full shrink-0">
        <img 
          src={game.coverUrl} 
          alt={game.name} 
          className="w-full h-full object-cover transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        
        <button 
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(game.id);
          }}
          className="absolute top-4 right-4 p-2.5 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-colors z-10"
        >
          <Heart className={cn("w-5 h-5", isFavorite ? "fill-red-500 text-red-500" : "")} />
        </button>
      </div>

      <div className="p-5 flex flex-col items-center justify-center text-center flex-1 bg-white relative top-[-10px] rounded-t-[30px] z-20">
        <h3 className="font-title text-xl font-bold text-[#111827] mb-1">{game.name}</h3>
        <p className="font-sans text-xs text-gray-500 font-medium line-clamp-1 w-full px-4 mb-4">{game.shortDescription}</p>
        
        <button className="font-title bg-gradient-to-r from-[#3B2FA5] to-[#2563EB] text-white py-3 px-10 rounded-xl font-bold shadow-[0_6px_20px_rgba(37,99,235,0.25)] hover:shadow-[0_8px_25px_rgba(37,99,235,0.4)] transition-all uppercase tracking-wider text-xs w-full max-w-[200px]">
          View Cheats
        </button>
      </div>
    </motion.div>
  );
}

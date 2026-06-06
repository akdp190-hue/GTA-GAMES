import { useNavigate } from 'react-router-dom';
import { GameCard } from '../components/GameCard';
import { gamesData } from '../data';
import { useAppStore } from '../store';
import { Heart, ArrowLeft } from 'lucide-react';

export function Favorites() {
  const favorites = useAppStore(state => state.favorites);
  const navigate = useNavigate();

  const favoriteGames = gamesData.filter(game => favorites.includes(game.id));

  return (
    <div className="min-h-screen pb-8 bg-gray-50 px-6 pt-12">
      <div className="mb-8 flex items-center space-x-4">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-gray-900" />
        </button>
        <div>
          <h1 className="font-title text-3xl font-bold text-gta-purple-900 flex items-center gap-2">
            <Heart className="w-8 h-8 text-red-500 fill-red-500" />
            Favorites
          </h1>
          <p className="font-sans text-gray-500 text-sm font-medium mt-1">Your saved cheat guides</p>
        </div>
      </div>

      {favoriteGames.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Heart className="w-10 h-10 text-gray-300" />
          </div>
          <h2 className="font-title text-xl font-bold text-gray-700 mb-2">No favorites yet</h2>
          <p className="font-sans text-sm text-gray-500 mb-6">Explore the games and tap the heart icon to save them here.</p>
          <button 
            onClick={() => navigate('/home')}
            className="font-title bg-gradient-to-r from-gta-purple-900 to-gta-blue-500 text-white font-bold py-3 px-6 rounded-xl shadow-lg"
          >
            Explore Games
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {favoriteGames.map((game, index) => (
            <GameCard key={game.id} game={game} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}

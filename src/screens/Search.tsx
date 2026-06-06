import { useState } from 'react';
import { Search, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { gamesData } from '../data';
import { GameCard } from '../components/GameCard';

export function SearchScreen() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const filtered = gamesData.filter(g => g.name.toLowerCase().includes(query.toLowerCase()));
  
  return (
    <div className="min-h-screen bg-gray-50 pb-8 px-6 pt-12">
      <div className="mb-8 flex items-center space-x-4">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors shrink-0"
        >
          <ArrowLeft className="w-6 h-6 text-gray-900" />
        </button>
        <h1 className="font-title text-3xl font-bold text-[#111827] tracking-tight m-0">Search Games</h1>
      </div>
      <div className="mb-8">
         <div className="relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
            <input 
               type="text" 
               placeholder="Search GTA Game..."
               className="w-full bg-white border-2 border-gray-100 rounded-full py-4 pl-12 pr-4 font-bold text-[#111827] placeholder-gray-400 focus:outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all"
               value={query}
               onChange={(e) => setQuery(e.target.value)}
            />
         </div>
      </div>
      <div className="space-y-6">
        {filtered.map((g, i) => <GameCard key={g.id} game={g} index={i} />)}
        {filtered.length === 0 && query !== '' && (
          <div className="text-center py-10 text-gray-500 font-medium">
             No games found matching "{query}"
          </div>
        )}
      </div>
    </div>
  )
}

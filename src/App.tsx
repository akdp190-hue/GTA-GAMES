import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Onboarding } from './screens/Onboarding';
import { Home } from './screens/Home';
import { GameDetails } from './screens/GameDetails';
import { Favorites } from './screens/Favorites';
import { Profile } from './screens/Profile';
import { SearchScreen } from './screens/Search';
import { useAppStore } from './store';

function AppContent() {
  const location = useLocation();
  const profile = useAppStore(state => state.profile);

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="bg-black min-h-screen w-full flex items-center justify-center font-sans">
      <div className="w-full max-w-[480px] h-[100dvh] md:h-[90vh] md:rounded-[48px] overflow-hidden bg-white relative shadow-2xl md:border-8 border-gray-900 flex flex-col">
        <div className="flex-1 overflow-y-auto overflow-x-hidden relative scroll-smooth bg-white pb-safe flex flex-col">
          <Routes>
            <Route path="/" element={profile ? <Home /> : <Onboarding />} />
            <Route path="/home" element={<Home />} />
            <Route path="/search" element={<SearchScreen />} />
            <Route path="/game/:id" element={<GameDetails />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}


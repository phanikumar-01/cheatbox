import React, { useState, useEffect, useMemo } from 'react';
import { GAMES } from './data';
import { Game, FilterState } from './types';
import GameCard from './components/GameCard';
import GameDetails from './components/GameDetails';
import Toast from './components/Toast';
import { Search, Gamepad2, Filter, Github } from 'lucide-react';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('cheatbox-favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    genre: null,
    year: null,
    rating: null
  });
  const [toast, setToast] = useState({ visible: false, message: '' });

  useEffect(() => {
    localStorage.setItem('cheatbox-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  const showToast = (message: string) => {
    setToast({ visible: true, message });
  };

  // Filter Logic
  const filteredGames = useMemo(() => {
    return GAMES.filter(game => {
      // Search
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        game.title.toLowerCase().includes(query) ||
        game.cheats.some(c => c.code.toLowerCase().includes(query) || c.description.toLowerCase().includes(query)) ||
        game.secrets.some(s => s.title.toLowerCase().includes(query));

      if (!matchesSearch) return false;

      // Filters
      if (filters.genre && game.genre !== filters.genre) return false;
      if (filters.year && game.year !== filters.year) return false;
      if (filters.rating && game.rating < filters.rating) return false;

      return true;
    });
  }, [searchQuery, filters]);

  const uniqueGenres = Array.from(new Set(GAMES.map(g => g.genre))).sort();
  const uniqueYears = Array.from(new Set(GAMES.map(g => g.year))).sort((a, b) => b - a);

  return (
    <div className="min-h-screen bg-brand-black text-brand-text font-sans selection:bg-brand-red selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-brand-black/95 backdrop-blur-md border-b border-brand-gray/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-red rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(229,9,20,0.5)]">
                <Gamepad2 className="text-white" size={24} />
              </div>
              <h1 className="text-2xl font-black tracking-tight text-white">
                CHEAT<span className="text-brand-red">BOX</span>
              </h1>
            </div>

            {/* Search Bar */}
            <div className="relative flex-1 max-w-xl">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-textSec" size={20} />
              <input
                type="text"
                placeholder="Search games, codes, secrets..."
                className="w-full bg-brand-dark border border-brand-gray rounded-full py-2.5 pl-10 pr-4 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-all placeholder:text-brand-gray/50 text-white"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Links / Social */}
            <div className="hidden md:flex items-center gap-4">
              <a href="#" className="text-brand-textSec hover:text-white transition-colors">
                <Github size={24} />
              </a>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-brand-gray/30">
            <div className="flex items-center text-brand-textSec text-sm mr-2">
              <Filter size={14} className="mr-1" /> Filters:
            </div>
            
            <select 
              className="bg-brand-dark border border-brand-gray text-sm rounded-md px-3 py-1.5 focus:border-brand-red focus:outline-none text-white cursor-pointer hover:border-brand-textSec transition-colors"
              value={filters.genre || ''}
              onChange={(e) => setFilters({...filters, genre: e.target.value || null})}
            >
              <option value="">All Genres</option>
              {uniqueGenres.map(g => <option key={g} value={g}>{g}</option>)}
            </select>

            <select 
              className="bg-brand-dark border border-brand-gray text-sm rounded-md px-3 py-1.5 focus:border-brand-red focus:outline-none text-white cursor-pointer hover:border-brand-textSec transition-colors"
              value={filters.year || ''}
              onChange={(e) => setFilters({...filters, year: e.target.value ? Number(e.target.value) : null})}
            >
              <option value="">All Years</option>
              {uniqueYears.map(y => <option key={y} value={y}>{y}</option>)}
            </select>

            {(filters.genre || filters.year) && (
              <button 
                onClick={() => setFilters({genre: null, year: null, rating: null})}
                className="text-xs text-brand-red hover:underline ml-auto"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {filteredGames.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredGames.map(game => (
              <GameCard 
                key={game.id} 
                game={game} 
                isFavorite={favorites.includes(game.id)}
                onToggleFavorite={toggleFavorite}
                onOpenDetails={setSelectedGame}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-brand-gray mb-4">
              <Gamepad2 size={64} className="mx-auto opacity-20" />
            </div>
            <h3 className="text-xl font-bold text-brand-textSec">No games found</h3>
            <p className="text-brand-gray mt-2">Try adjusting your search or filters</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-brand-gray mt-12 py-8 bg-brand-dark">
        <div className="container mx-auto px-4 text-center">
          <p className="text-brand-textSec text-sm">
            &copy; 2024 <span className="text-brand-red font-bold">CheatBox</span>. For educational purposes only.
          </p>
        </div>
      </footer>

      {/* Modals & Overlays */}
      {selectedGame && (
        <GameDetails 
          game={selectedGame} 
          onClose={() => setSelectedGame(null)} 
          onCopy={showToast}
        />
      )}

      <Toast 
        message={toast.message} 
        isVisible={toast.visible} 
        onClose={() => setToast({ ...toast, visible: false })} 
      />
    </div>
  );
};

export default App;
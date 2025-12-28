import React from 'react';
import { Game } from '../types';
import { Heart, Terminal, MapPin, Eye } from 'lucide-react';

interface GameCardProps {
  game: Game;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onOpenDetails: (game: Game) => void;
}

const GameCard: React.FC<GameCardProps> = ({ game, isFavorite, onToggleFavorite, onOpenDetails }) => {
  return (
    <div 
      className="group relative bg-brand-dark border border-brand-gray rounded-xl overflow-hidden hover:border-brand-red transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(229,9,20,0.2)] flex flex-col h-full focus-within:ring-2 focus-within:ring-brand-red"
      tabIndex={0}
      onKeyDown={(e) => {
        if(e.key === 'Enter') onOpenDetails(game);
      }}
    >
      {/* Image Container */}
      <div className="relative h-48 w-full overflow-hidden">
        <img 
          src={game.coverImage} 
          alt={`${game.title} Cover`} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-80" />
        
        {/* Quick Actions Overlay (Visible on Hover/Focus) */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm">
          <button 
            onClick={(e) => { e.stopPropagation(); onOpenDetails(game); }}
            className="p-3 bg-brand-red rounded-full text-white hover:bg-brand-redHover transition-transform transform hover:scale-110 shadow-lg"
            title="View Details"
            aria-label={`View details for ${game.title}`}
          >
            <Eye size={20} />
          </button>
          <button 
             onClick={(e) => { e.stopPropagation(); onToggleFavorite(game.id); }}
             className={`p-3 rounded-full shadow-lg transition-transform transform hover:scale-110 ${isFavorite ? 'bg-white text-brand-red' : 'bg-brand-gray text-white hover:bg-white hover:text-brand-red'}`}
             title={isFavorite ? "Remove Favorite" : "Add Favorite"}
             aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow relative">
        <div className="flex justify-between items-start mb-2">
           <span className="text-xs font-bold text-brand-red tracking-wider uppercase">{game.genre}</span>
           <span className="text-xs text-brand-textSec bg-brand-gray px-2 py-0.5 rounded">{game.year}</span>
        </div>
        
        <h3 className="text-xl font-bold text-brand-text mb-2 line-clamp-1 group-hover:text-brand-red transition-colors">
          {game.title}
        </h3>
        
        <div className="flex flex-wrap gap-2 mt-auto">
          {game.tags.slice(0, 3).map(tag => (
            <span key={tag} className="text-[10px] text-brand-textSec border border-brand-gray px-2 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>

        {/* Stats Row */}
        <div className="mt-4 pt-3 border-t border-brand-gray flex justify-between text-brand-textSec text-sm">
          <div className="flex items-center gap-1">
             <Terminal size={14} className="text-brand-red" />
             <span>{game.cheats.length} Cheats</span>
          </div>
          <div className="flex items-center gap-1">
             <MapPin size={14} className="text-brand-red" />
             <span>{game.locations.length + game.secrets.length} Secrets</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameCard;
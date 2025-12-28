import React, { useState } from 'react';
import { Game, TabType, Cheat, Secret, Location } from '../types';
import { X, Copy, MapPin, EyeOff, Terminal, Star } from 'lucide-react';

interface GameDetailsProps {
  game: Game;
  onClose: () => void;
  onCopy: (text: string) => void;
}

const GameDetails: React.FC<GameDetailsProps> = ({ game, onClose, onCopy }) => {
  const [activeTab, setActiveTab] = useState<TabType>('cheats');

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    onCopy("Copied to clipboard!");
  };

  const TabButton = ({ id, label, icon: Icon }: { id: TabType; label: string; icon: any }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-medium transition-colors border-b-2 ${
        activeTab === id 
          ? 'border-brand-red text-brand-red' 
          : 'border-transparent text-brand-textSec hover:text-brand-text hover:bg-brand-gray/30'
      }`}
    >
      <Icon size={16} />
      {label}
    </button>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div 
        className="bg-brand-dark w-full max-w-4xl max-h-[90vh] rounded-2xl border border-brand-gray shadow-2xl overflow-hidden flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Left Side: Visuals & Meta */}
        <div className="md:w-1/3 relative">
          <div className="h-48 md:h-full w-full">
            <img 
              src={game.coverImage} 
              alt={game.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent md:bg-gradient-to-r" />
          </div>
          <button 
            onClick={onClose}
            className="absolute top-4 left-4 md:hidden p-2 bg-black/50 rounded-full text-white"
          >
            <X size={20} />
          </button>
          
          <div className="absolute bottom-0 left-0 p-6 w-full">
            <h2 className="text-3xl font-bold text-white mb-2 leading-tight">{game.title}</h2>
            <div className="flex items-center gap-2 mb-4">
               <Star className="text-yellow-500 fill-yellow-500" size={16} />
               <span className="text-white font-bold">{game.rating}</span>
               <span className="text-brand-textSec mx-2">•</span>
               <span className="text-brand-textSec">{game.year}</span>
               <span className="text-brand-textSec mx-2">•</span>
               <span className="text-brand-textSec">{game.genre}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {game.tags.map(tag => (
                <span key={tag} className="text-xs bg-brand-red/20 text-brand-red px-2 py-1 rounded border border-brand-red/30">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="flex-1 flex flex-col bg-brand-dark md:border-l border-brand-gray min-h-[500px]">
          {/* Header Actions for Desktop */}
          <div className="hidden md:flex justify-end p-4">
            <button onClick={onClose} className="p-2 text-brand-textSec hover:text-white transition-colors">
              <X size={24} />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-brand-gray bg-brand-black/20">
            <TabButton id="cheats" label="Cheats" icon={Terminal} />
            <TabButton id="secrets" label="Secrets" icon={EyeOff} />
            <TabButton id="locations" label="Locations" icon={MapPin} />
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
            
            {activeTab === 'cheats' && (
              <div className="space-y-4">
                {game.cheats.length === 0 ? <p className="text-brand-textSec italic">No cheats listed.</p> : 
                game.cheats.map((cheat, idx) => (
                  <div key={idx} className="bg-brand-black border border-brand-gray rounded-lg p-4 group hover:border-brand-red/50 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <code className="font-mono text-lg text-brand-red bg-brand-red/10 px-3 py-1 rounded">
                        {cheat.code}
                      </code>
                      <button 
                        onClick={() => copyToClipboard(cheat.code)}
                        className="text-brand-textSec hover:text-white opacity-0 group-hover:opacity-100 transition-opacity p-2"
                        title="Copy Code"
                      >
                        <Copy size={18} />
                      </button>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-brand-textSec text-sm">{cheat.description}</p>
                      <span className="text-xs font-bold text-white uppercase tracking-wider bg-brand-gray/50 px-2 py-1 rounded ml-4 whitespace-nowrap">
                        {cheat.effect}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'secrets' && (
              <div className="space-y-6">
                {game.secrets.map((secret, idx) => (
                  <div key={idx} className="flex gap-4 p-4 rounded-lg hover:bg-brand-gray/10 transition-colors">
                    <div className="mt-1 min-w-[24px]">
                      <EyeOff className="text-brand-red" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">{secret.title}</h4>
                      <p className="text-brand-textSec text-sm leading-relaxed">{secret.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'locations' && (
              <div className="grid grid-cols-1 gap-4">
                {game.locations.map((loc, idx) => (
                  <div key={idx} className="bg-brand-black border border-brand-gray rounded-lg overflow-hidden">
                    <div className="h-32 bg-brand-gray/20 relative">
                       {/* Placeholder for location image if available, using a pattern or abstract div for now */}
                       <div className="absolute inset-0 flex items-center justify-center text-brand-gray/20">
                          <MapPin size={48} />
                       </div>
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold text-white mb-1">{loc.name}</h4>
                      <p className="text-brand-textSec text-sm">{loc.description}</p>
                      {loc.coordinates && (
                         <div className="mt-2 text-xs font-mono text-brand-red bg-brand-red/5 inline-block px-2 py-1 rounded">
                           {loc.coordinates}
                         </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameDetails;
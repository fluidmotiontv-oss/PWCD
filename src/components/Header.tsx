import React from 'react';
import { 
  MapPin, 
  Waves, 
  Volume2, 
  VolumeX, 
  Radio, 
  Compass, 
  PlusCircle, 
  Sparkles,
  ChevronDown,
  Navigation
} from 'lucide-react';
import { Town, MarineConditions, MediaChannel } from '../types';

interface HeaderProps {
  currentTown: Town;
  onOpenTownSwitcher: () => void;
  conditions: MarineConditions;
  isMediaPlaying: boolean;
  activeMediaChannel: MediaChannel | null;
  onToggleMasterMedia: () => void;
  onOpenAddBusiness: () => void;
  onSelectCategory: (cat: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTown,
  onOpenTownSwitcher,
  conditions,
  isMediaPlaying,
  activeMediaChannel,
  onToggleMasterMedia,
  onOpenAddBusiness,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-stone-900/95 backdrop-blur-md border-b border-stone-800 text-stone-100 shadow-lg transition-all">
      {/* Top Marine & Town Alert Bar */}
      <div className="bg-stone-950 border-b border-stone-800/80 px-4 py-1.5 text-xs text-stone-400">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-4">
            <span className="inline-flex items-center gap-1.5 text-amber-400 font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              Port Waikato Live
            </span>
            <span className="hidden sm:inline-block text-stone-600">|</span>
            <span className="hidden sm:inline-flex items-center gap-1">
              <Waves className="w-3.5 h-3.5 text-sky-400" />
              Tide: <strong className="text-stone-200">{conditions.nextTideType} {conditions.nextTideTime}</strong> ({conditions.tideHeight})
            </span>
            <span className="hidden md:inline-block text-stone-600">|</span>
            <span className="hidden md:inline-flex items-center gap-1">
              <Compass className="w-3.5 h-3.5 text-emerald-400" />
              Swell: <span className="text-stone-300">{conditions.swellHeight}</span> • Bar: <span className="text-amber-300 font-medium">{conditions.riverBarStatus}</span>
            </span>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            <button
              onClick={onOpenTownSwitcher}
              id="town-selector-badge"
              className="inline-flex items-center gap-1 text-stone-300 hover:text-amber-400 transition-colors cursor-pointer"
            >
              <Navigation className="w-3 h-3 text-amber-500" />
              <span>Town: <strong className="text-stone-100">{currentTown.name}</strong></span>
              <span className="text-[10px] bg-stone-800 text-stone-400 px-1.5 py-0.5 rounded font-mono">Tuakau / Pukekohe next</span>
              <ChevronDown className="w-3 h-3 text-stone-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo / Brand */}
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-stone-950 font-black text-xl shadow-md shadow-amber-500/20 border border-amber-400/40">
              PW
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-stone-100 font-serif">
                  {currentTown.name} <span className="text-amber-400 font-sans font-semibold text-xs tracking-normal uppercase bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">Directory</span>
                </h1>
              </div>
              <p className="text-xs text-stone-400 hidden sm:block">
                Local businesses, campground, Pee Dub merch, trades & live beach/river media
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2.5">
            {/* Master Media Chooser Quick Button */}
            <button
              id="master-media-trigger-btn"
              onClick={onToggleMasterMedia}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all border shadow-sm cursor-pointer ${
                isMediaPlaying
                  ? 'bg-amber-500/20 border-amber-400 text-amber-300 ring-2 ring-amber-500/30'
                  : 'bg-stone-800 hover:bg-stone-700/80 border-stone-700 text-stone-200 hover:text-stone-50'
              }`}
            >
              {isMediaPlaying ? (
                <>
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-80"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
                  </span>
                  <Radio className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                  <span className="hidden sm:inline">Playing:</span>
                  <span className="truncate max-w-[110px] text-amber-200 font-medium">
                    {activeMediaChannel?.title || 'Live Mix'}
                  </span>
                  <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                </>
              ) : (
                <>
                  <Radio className="w-3.5 h-3.5 text-sky-400" />
                  <span>Master Media</span>
                  <span className="hidden md:inline text-[11px] bg-stone-700/60 px-1.5 py-0.5 rounded text-stone-300">Live Mix / Cams</span>
                </>
              )}
            </button>

            {/* Add Business */}
            <button
              id="add-listing-header-btn"
              onClick={onOpenAddBusiness}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-amber-500 hover:bg-amber-400 text-stone-950 transition-colors shadow-sm cursor-pointer"
            >
              <PlusCircle className="w-3.5 h-3.5 text-stone-950 font-bold" />
              <span className="hidden sm:inline">List Business</span>
              <span className="sm:hidden">List</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

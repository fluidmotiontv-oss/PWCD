/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Header 
} from './components/Header';
import { 
  DirectoryFilter 
} from './components/DirectoryFilter';
import { 
  BusinessCard 
} from './components/BusinessCard';
import { 
  BusinessProfileView 
} from './components/BusinessProfileView';
import { 
  MasterMediaChooser 
} from './components/MasterMediaChooser';
import { 
  TownSwitcherModal 
} from './components/TownSwitcherModal';
import { 
  AddBusinessModal 
} from './components/AddBusinessModal';
import { 
  Town, 
  TownId, 
  BusinessListing, 
  BusinessCategory, 
  MediaChannel 
} from './types';
import { 
  TOWNS_DATA, 
  PORT_WAIKATO_CONDITIONS, 
  INITIAL_BUSINESSES, 
  MEDIA_CHANNELS 
} from './data/directoryData';
import { soundEngine } from './utils/audioEngine';
import { 
  Volume2, 
  VolumeX, 
  Square, 
  Play, 
  Radio, 
  Waves, 
  Compass, 
  Sparkles, 
  Tent, 
  Flame, 
  MapPin, 
  ArrowRight,
  ShieldAlert,
  Info
} from 'lucide-react';

export default function App() {
  const [currentTownId, setCurrentTownId] = useState<TownId>('port-waikato');
  const [businesses, setBusinesses] = useState<BusinessListing[]>(INITIAL_BUSINESSES);
  const [selectedCategory, setSelectedCategory] = useState<BusinessCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openOnly, setOpenOnly] = useState<boolean>(false);
  const [selectedBusiness, setSelectedBusiness] = useState<BusinessListing | null>(null);

  // Modals
  const [isMediaChooserOpen, setIsMediaChooserOpen] = useState<boolean>(false);
  const [isTownSwitcherOpen, setIsTownSwitcherOpen] = useState<boolean>(false);
  const [isAddBusinessOpen, setIsAddBusinessOpen] = useState<boolean>(false);

  // Audio / Master Media Player State
  const [isMediaPlaying, setIsMediaPlaying] = useState<boolean>(false);
  const [activeChannelId, setActiveChannelId] = useState<string | null>(null);
  const [volume, setVolume] = useState<number>(0.7);

  const currentTown = useMemo(() => {
    return TOWNS_DATA.find(t => t.id === currentTownId) || TOWNS_DATA[0];
  }, [currentTownId]);

  // Audio handlers
  const handlePlayChannel = (channelId: string) => {
    soundEngine.playChannel(channelId);
    setActiveChannelId(channelId);
    setIsMediaPlaying(true);
  };

  const handleStopMedia = () => {
    soundEngine.stop();
    setIsMediaPlaying(false);
    setActiveChannelId(null);
  };

  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    soundEngine.setMasterVolume(newVol);
  };

  const activeMediaChannel = useMemo(() => {
    return MEDIA_CHANNELS.find(c => c.id === activeChannelId) || null;
  }, [activeChannelId]);

  // Add custom listing
  const handleAddListing = (newListing: BusinessListing) => {
    setBusinesses(prev => [newListing, ...prev]);
  };

  // Filter listings
  const filteredBusinesses = useMemo(() => {
    return businesses.filter(item => {
      // Filter by town
      if (item.townId !== currentTownId) return false;

      // Filter by category
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }

      // Filter by open only
      if (openOnly && !item.isOpenNow) {
        return false;
      }

      // Filter by search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesTagline = item.tagline.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        const matchesCategory = item.categoryLabel.toLowerCase().includes(q);
        const matchesFeatures = item.features.some(f => f.toLowerCase().includes(q));
        const matchesProducts = item.products?.some(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
        const matchesServices = item.services?.some(s => s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q));

        if (!matchesName && !matchesTagline && !matchesDesc && !matchesCategory && !matchesFeatures && !matchesProducts && !matchesServices) {
          return false;
        }
      }

      return true;
    });
  }, [businesses, currentTownId, selectedCategory, openOnly, searchQuery]);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: { [key: string]: number } = {};
    businesses.filter(b => b.townId === currentTownId).forEach(b => {
      counts[b.category] = (counts[b.category] || 0) + 1;
    });
    return counts;
  }, [businesses, currentTownId]);

  // If a business profile is selected, render full profile page
  if (selectedBusiness) {
    return (
      <div className="min-h-screen bg-stone-50 text-stone-900 font-sans">
        <Header
          currentTown={currentTown}
          onOpenTownSwitcher={() => setIsTownSwitcherOpen(true)}
          conditions={PORT_WAIKATO_CONDITIONS}
          isMediaPlaying={isMediaPlaying}
          activeMediaChannel={activeMediaChannel}
          onToggleMasterMedia={() => setIsMediaChooserOpen(true)}
          onOpenAddBusiness={() => setIsAddBusinessOpen(true)}
          onSelectCategory={(cat) => {
            setSelectedCategory(cat as BusinessCategory);
            setSelectedBusiness(null);
          }}
        />

        <BusinessProfileView
          business={selectedBusiness}
          onBack={() => setSelectedBusiness(null)}
          onSelectTown={() => setIsTownSwitcherOpen(true)}
        />

        {/* Master Media Modals */}
        <MasterMediaChooser
          isOpen={isMediaChooserOpen}
          onClose={() => setIsMediaChooserOpen(false)}
          isMediaPlaying={isMediaPlaying}
          activeChannelId={activeChannelId}
          onPlayChannel={handlePlayChannel}
          onStopMedia={handleStopMedia}
          volume={volume}
          onVolumeChange={handleVolumeChange}
        />

        <TownSwitcherModal
          isOpen={isTownSwitcherOpen}
          onClose={() => setIsTownSwitcherOpen(false)}
          currentTownId={currentTownId}
          onSelectTown={(id) => {
            setCurrentTownId(id);
            setSelectedBusiness(null);
          }}
        />

        <AddBusinessModal
          isOpen={isAddBusinessOpen}
          onClose={() => setIsAddBusinessOpen(false)}
          onAddListing={handleAddListing}
          currentTownId={currentTownId}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col font-sans selection:bg-amber-200">
      {/* Main Top Header */}
      <Header
        currentTown={currentTown}
        onOpenTownSwitcher={() => setIsTownSwitcherOpen(true)}
        conditions={PORT_WAIKATO_CONDITIONS}
        isMediaPlaying={isMediaPlaying}
        activeMediaChannel={activeMediaChannel}
        onToggleMasterMedia={() => setIsMediaChooserOpen(true)}
        onOpenAddBusiness={() => setIsAddBusinessOpen(true)}
        onSelectCategory={(cat) => setSelectedCategory(cat as BusinessCategory)}
      />

      {/* Main Town Hero / Intro Banner */}
      <section className="relative bg-stone-900 text-stone-100 overflow-hidden border-b border-stone-800">
        {/* Subtle background image overlay with atmospheric dark gradient */}
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none mix-blend-luminosity"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-900/90 to-stone-900/80 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Te Pūaha o Waikato • Port Waikato Hub</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-serif tracking-tight text-white leading-tight">
              Community Directory & <br className="hidden sm:inline" />
              <span className="text-amber-400">Live Coastal Media Hub</span>
            </h2>

            <p className="text-sm sm:text-base text-stone-300 leading-relaxed max-w-2xl">
              Explore authentic local businesses, the holiday park campground, official Pee Dub hoodies & hats, fresh takeaway fish & chips, registered trade services, and live beach & river soundscapes.
            </p>
          </div>

          {/* Quick Highlight Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
            
            {/* Quick Link: Pee Dub Hoodies & Hats */}
            <div
              id="hero-quick-peedub-card"
              onClick={() => {
                const found = businesses.find(b => b.id === 'pee-dub-hoodies-hats');
                if (found) setSelectedBusiness(found);
              }}
              className="group p-3.5 rounded-2xl bg-stone-800/80 hover:bg-stone-800 border border-stone-700/80 hover:border-amber-500/60 transition-all cursor-pointer flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500 text-stone-950 font-black text-sm shadow">
                  PW
                </div>
                <div>
                  <div className="text-xs font-bold text-stone-100 group-hover:text-amber-300 transition-colors">
                    Pee Dub Hoodies & Hats
                  </div>
                  <div className="text-[11px] text-stone-400">
                    Official heavy fleece & cord snapbacks
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
            </div>

            {/* Quick Link: Campground */}
            <div
              id="hero-quick-campground-card"
              onClick={() => {
                const found = businesses.find(b => b.id === 'port-waikato-holiday-park');
                if (found) setSelectedBusiness(found);
              }}
              className="group p-3.5 rounded-2xl bg-stone-800/80 hover:bg-stone-800 border border-stone-700/80 hover:border-emerald-500/60 transition-all cursor-pointer flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-600 text-white shadow">
                  <Tent className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-stone-100 group-hover:text-emerald-300 transition-colors">
                    Port Waikato Campground
                  </div>
                  <div className="text-[11px] text-stone-400">
                    Holiday park, cabins & powered RV sites
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
            </div>

            {/* Quick Link: Master Media */}
            <div
              id="hero-quick-media-card"
              onClick={() => setIsMediaChooserOpen(true)}
              className="group p-3.5 rounded-2xl bg-stone-800/80 hover:bg-stone-800 border border-stone-700/80 hover:border-sky-500/60 transition-all cursor-pointer flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-sky-600 text-white shadow">
                  <Radio className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-stone-100 group-hover:text-sky-300 transition-colors">
                    Live Beach & River Mixes
                  </div>
                  <div className="text-[11px] text-stone-400">
                    Waves soundscape & Dub synthesizer
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-sky-400 group-hover:translate-x-1 transition-all" />
            </div>

          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
        
        {/* Filters and Controls */}
        <DirectoryFilter
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          categoryCounts={categoryCounts}
          totalCount={businesses.filter(b => b.townId === currentTownId).length}
          openOnly={openOnly}
          onToggleOpenOnly={() => setOpenOnly(!openOnly)}
        />

        {/* Results Header */}
        <div className="flex items-center justify-between pt-2 border-t border-stone-200 text-xs text-stone-600">
          <div>
            Showing <strong className="text-stone-900">{filteredBusinesses.length}</strong> local {filteredBusinesses.length === 1 ? 'listing' : 'listings'} in <strong>{currentTown.name}</strong>
            {selectedCategory !== 'all' && <span> • Category: <strong className="text-amber-800 capitalize">{selectedCategory.replace('_', ' ')}</strong></span>}
            {searchQuery && <span> • Matching: "<span className="text-stone-900 italic">{searchQuery}</span>"</span>}
          </div>

          {(selectedCategory !== 'all' || searchQuery || openOnly) && (
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setOpenOnly(false);
              }}
              className="text-amber-700 hover:text-amber-900 font-semibold cursor-pointer underline underline-offset-2"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Directory Grid */}
        {filteredBusinesses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBusinesses.map((business) => (
              <BusinessCard
                key={business.id}
                business={business}
                onSelect={(b) => setSelectedBusiness(b)}
              />
            ))}
          </div>
        ) : (
          <div className="p-12 text-center bg-white rounded-3xl border border-stone-200 space-y-3">
            <Info className="w-8 h-8 text-stone-400 mx-auto" />
            <h3 className="text-base font-bold text-stone-800 font-serif">No listings match your search</h3>
            <p className="text-xs text-stone-500 max-w-sm mx-auto">
              Try adjusting your search terms or clearing the active category filters.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setOpenOnly(false);
              }}
              className="px-4 py-2 rounded-xl bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 transition-colors"
            >
              Show All Listings
            </button>
          </div>
        )}

        {/* Local Community Information & River Bar Noticeboard */}
        <section className="bg-stone-900 text-stone-100 rounded-3xl p-6 sm:p-8 border border-stone-800 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-stone-800 pb-4">
            <div>
              <h3 className="text-lg font-bold font-serif text-stone-100">
                Port Waikato Community Notes & Marine Safety
              </h3>
              <p className="text-xs text-stone-400">
                Essential coastal safety numbers, volunteer services, and visitor guidelines
              </p>
            </div>
            <span className="text-[11px] font-mono text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20">
              VHF Ch. 80 Coastguard
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="bg-stone-950/80 p-4 rounded-2xl border border-stone-800 space-y-1.5">
              <div className="font-bold text-amber-300 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-amber-400" />
                <span>Sunset Beach Surf Patrol</span>
              </div>
              <p className="text-stone-300">
                Always swim between the red & yellow flags. Sunset Beach has strong rips and shifting sand banks. In an emergency dial 111 and request Police/Surf Lifesaving.
              </p>
            </div>

            <div className="bg-stone-950/80 p-4 rounded-2xl border border-stone-800 space-y-1.5">
              <div className="font-bold text-sky-300 flex items-center gap-1.5">
                <Waves className="w-4 h-4 text-sky-400" />
                <span>Waikato River Bar Crossing</span>
              </div>
              <p className="text-stone-300">
                Bar status is checked daily. Only attempt crossing with a seaworthy vessel, lifejackets worn, and weather permitting around high tide.
              </p>
            </div>

            <div className="bg-stone-950/80 p-4 rounded-2xl border border-stone-800 space-y-1.5">
              <div className="font-bold text-emerald-300 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>Scalable Town Expansion</span>
              </div>
              <p className="text-stone-300">
                Tuakau directory hub and Pukekohe regional platform are currently in preparation. Local businesses can register early using the List Business button.
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* Floating Bottom Mini Player when Master Media is active */}
      {isMediaPlaying && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-96 z-40 bg-stone-950/95 backdrop-blur-md border border-amber-500/60 rounded-2xl p-3.5 text-stone-100 shadow-2xl animate-in slide-in-from-bottom duration-200">
          <div className="flex items-center justify-between gap-3">
            <div 
              onClick={() => setIsMediaChooserOpen(true)}
              className="flex items-center gap-2.5 flex-1 min-w-0 cursor-pointer"
            >
              <div className="p-2 rounded-xl bg-amber-500 text-stone-950">
                <Radio className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] text-amber-400 font-mono flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                  Live Audio Stream
                </div>
                <div className="text-xs font-bold text-stone-100 truncate">
                  {activeMediaChannel?.title || 'Master Media'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setIsMediaChooserOpen(true)}
                className="px-2.5 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 text-[11px] font-semibold text-stone-200 transition-colors cursor-pointer"
              >
                Channels
              </button>
              <button
                onClick={handleStopMedia}
                className="p-1.5 rounded-lg bg-red-500/20 text-red-300 hover:bg-red-500/30 transition-colors cursor-pointer"
                title="Stop Audio"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-stone-950 border-t border-stone-800 text-stone-400 text-xs py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-7 w-7 rounded-lg bg-amber-500 flex items-center justify-center text-stone-950 font-black text-xs">
              PW
            </div>
            <div>
              <p className="text-stone-200 font-bold font-serif">Port Waikato Community Directory</p>
              <p className="text-[11px] text-stone-500">Connecting Sunset Beach, river mouth, holidaymakers & local trades</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <button
              onClick={() => setIsTownSwitcherOpen(true)}
              className="text-stone-400 hover:text-amber-400 transition-colors"
            >
              Towns: Port Waikato • Tuakau • Pukekohe
            </button>
            <span>•</span>
            <button
              onClick={() => setIsMediaChooserOpen(true)}
              className="text-stone-400 hover:text-amber-400 transition-colors"
            >
              Live Media Chooser
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <MasterMediaChooser
        isOpen={isMediaChooserOpen}
        onClose={() => setIsMediaChooserOpen(false)}
        isMediaPlaying={isMediaPlaying}
        activeChannelId={activeChannelId}
        onPlayChannel={handlePlayChannel}
        onStopMedia={handleStopMedia}
        volume={volume}
        onVolumeChange={handleVolumeChange}
      />

      <TownSwitcherModal
        isOpen={isTownSwitcherOpen}
        onClose={() => setIsTownSwitcherOpen(false)}
        currentTownId={currentTownId}
        onSelectTown={(id) => {
          setCurrentTownId(id);
          setSelectedBusiness(null);
        }}
      />

      <AddBusinessModal
        isOpen={isAddBusinessOpen}
        onClose={() => setIsAddBusinessOpen(false)}
        onAddListing={handleAddListing}
        currentTownId={currentTownId}
      />
    </div>
  );
}

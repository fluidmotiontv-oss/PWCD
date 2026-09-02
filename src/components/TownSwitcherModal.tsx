import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Check, 
  Clock, 
  Building2, 
  ChevronRight, 
  Bell, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Town, TownId } from '../types';
import { TOWNS_DATA } from '../data/directoryData';

interface TownSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTownId: TownId;
  onSelectTown: (townId: TownId) => void;
}

export const TownSwitcherModal: React.FC<TownSwitcherModalProps> = ({
  isOpen,
  onClose,
  currentTownId,
  onSelectTown
}) => {
  const [notifyTown, setNotifyTown] = useState<string | null>(null);
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  if (!isOpen) return null;

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setNotifyTown(null);
        setSubscribed(false);
        setEmailInput('');
      }, 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        id="town-switcher-modal"
        className="bg-stone-900 border border-stone-700 rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-stone-100"
      >
        {/* Header */}
        <div className="p-5 border-b border-stone-800 bg-stone-950 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-stone-100 font-serif">
                Select Town Directory
              </h2>
              <p className="text-xs text-stone-400">
                Scalable directory network for North Waikato and Franklin communities
              </p>
            </div>
          </div>

          <button
            id="close-town-switcher-btn"
            onClick={onClose}
            className="p-2 rounded-lg text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-amber-400/90 font-mono">
            Available & Upcoming Town Hubs
          </div>

          <div className="space-y-3">
            {TOWNS_DATA.map((town) => {
              const isActive = town.status === 'active';
              const isSelected = town.id === currentTownId;

              return (
                <div
                  key={town.id}
                  id={`town-option-${town.id}`}
                  className={`p-4 rounded-xl border transition-all ${
                    isSelected
                      ? 'bg-amber-950/30 border-amber-500/80 ring-1 ring-amber-500/40'
                      : isActive
                      ? 'bg-stone-800/80 border-stone-700 hover:border-stone-600 cursor-pointer'
                      : 'bg-stone-800/40 border-stone-800/80 hover:border-stone-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-base text-stone-100 font-serif">
                          {town.name}
                        </h3>
                        <span className="text-xs text-stone-400 font-sans">
                          ({town.region})
                        </span>

                        {isActive ? (
                          <span className="text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                            Active Now
                          </span>
                        ) : (
                          <span className="text-[10px] font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <Clock className="w-3 h-3 text-amber-400" />
                            {town.id === 'tuakau' ? 'Next in Queue' : 'Planned Rollout'}
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-amber-300/80 italic font-serif">
                        "{town.tagline}"
                      </p>

                      <p className="text-xs text-stone-400 leading-relaxed">
                        {town.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {town.features.map((feat, i) => (
                          <span
                            key={i}
                            className="text-[10px] bg-stone-900/90 text-stone-300 px-2 py-0.5 rounded border border-stone-800"
                          >
                            {feat}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      {isActive ? (
                        <button
                          onClick={() => {
                            onSelectTown(town.id);
                            onClose();
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-amber-500 text-stone-950 shadow'
                              : 'bg-stone-700 hover:bg-amber-500 text-stone-200 hover:text-stone-950'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                              <span>Current</span>
                            </>
                          ) : (
                            <>
                              <span>Explore</span>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </>
                          )}
                        </button>
                      ) : (
                        <button
                          onClick={() => setNotifyTown(town.name)}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium bg-stone-800 hover:bg-stone-700 text-amber-300 border border-stone-700 flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Bell className="w-3.5 h-3.5" />
                          <span>Get Notified</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Notification Signup Drawer */}
          {notifyTown && (
            <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-500/40 animate-in fade-in space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-300">
                  Notify me when {notifyTown} directory goes live:
                </span>
                <button
                  onClick={() => setNotifyTown(null)}
                  className="text-xs text-stone-400 hover:text-stone-200"
                >
                  Cancel
                </button>
              </div>

              {subscribed ? (
                <div className="p-2 text-xs font-semibold text-emerald-300 bg-emerald-950/50 rounded border border-emerald-500/30 flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  Thanks! You're on the early priority list for {notifyTown}.
                </div>
              ) : (
                <form onSubmit={handleNotifySubmit} className="flex gap-2">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address..."
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="flex-1 bg-stone-950 border border-stone-700 rounded-lg px-3 py-1.5 text-xs text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-lg bg-amber-500 text-stone-950 font-bold text-xs hover:bg-amber-400 transition-colors"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Scalability Notice */}
          <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 text-xs text-stone-400 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <p>
              <strong>Multi-Town Architecture:</strong> The directory platform is architected to scale seamlessly into Tuakau (river farming & trade hub) and Pukekohe (Franklin commercial center) with dedicated town profiles, category taxonomies, and regional live media.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-stone-800 bg-stone-950 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

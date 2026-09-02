import React, { useState } from 'react';
import { 
  X, 
  Volume2, 
  VolumeX, 
  Play, 
  Square, 
  Waves, 
  Radio, 
  Video, 
  Eye, 
  Compass, 
  Wind, 
  Thermometer, 
  Sun, 
  Sliders, 
  Info,
  Maximize2,
  CheckCircle2
} from 'lucide-react';
import { MediaChannel, MarineConditions } from '../types';
import { MEDIA_CHANNELS, PORT_WAIKATO_CONDITIONS } from '../data/directoryData';

interface MasterMediaChooserProps {
  isOpen: boolean;
  onClose: () => void;
  isMediaPlaying: boolean;
  activeChannelId: string | null;
  onPlayChannel: (channelId: string) => void;
  onStopMedia: () => void;
  volume: number;
  onVolumeChange: (val: number) => void;
}

export const MasterMediaChooser: React.FC<MasterMediaChooserProps> = ({
  isOpen,
  onClose,
  isMediaPlaying,
  activeChannelId,
  onPlayChannel,
  onStopMedia,
  volume,
  onVolumeChange
}) => {
  const [selectedCam, setSelectedCam] = useState<string>('cam-sunset-beach');
  const [activeTab, setActiveTab] = useState<'audio' | 'cams' | 'conditions'>('audio');

  if (!isOpen) return null;

  const currentActiveChannel = MEDIA_CHANNELS.find(c => c.id === activeChannelId);
  const currentCam = MEDIA_CHANNELS.find(c => c.id === selectedCam) || MEDIA_CHANNELS[4];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        id="master-media-modal"
        className="bg-stone-900 border border-stone-700 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-stone-100"
      >
        {/* Modal Top Bar */}
        <div className="p-4 sm:p-5 border-b border-stone-800 bg-stone-950 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Radio className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold tracking-tight text-stone-100">
                  Master Media Chooser
                </h2>
                <span className="text-[11px] font-mono uppercase bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30">
                  Port Waikato Live Hub
                </span>
              </div>
              <p className="text-xs text-stone-400">
                Live ocean & river ambiance, Kiwi dub mixes, surf cam feeds, and marine status
              </p>
            </div>
          </div>

          <button
            id="close-master-media-btn"
            onClick={onClose}
            className="p-2 rounded-lg text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-stone-800 bg-stone-900/90 px-4 pt-2 gap-2 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('audio')}
            id="tab-audio-mixes"
            className={`px-4 py-2.5 rounded-t-lg transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'audio'
                ? 'bg-stone-800 text-amber-400 border-t-2 border-amber-500'
                : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/50'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            <span>Audio & Music Mixes</span>
            {isMediaPlaying && (
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('cams')}
            id="tab-live-cams"
            className={`px-4 py-2.5 rounded-t-lg transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'cams'
                ? 'bg-stone-800 text-amber-400 border-t-2 border-amber-500'
                : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/50'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            <span>Live Beach & River Cams</span>
          </button>

          <button
            onClick={() => setActiveTab('conditions')}
            id="tab-tides-conditions"
            className={`px-4 py-2.5 rounded-t-lg transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'conditions'
                ? 'bg-stone-800 text-amber-400 border-t-2 border-amber-500'
                : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/50'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Marine & Bar Report</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* TAB 1: AUDIO & MUSIC MIXES */}
          {activeTab === 'audio' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {MEDIA_CHANNELS.filter(c => c.type !== 'cam').map((channel) => {
                  const isCurrent = isMediaPlaying && activeChannelId === channel.id;

                  return (
                    <div
                      key={channel.id}
                      id={`channel-card-${channel.id}`}
                      onClick={() => onPlayChannel(channel.id)}
                      className={`group relative p-4 rounded-xl border transition-all cursor-pointer overflow-hidden ${
                        isCurrent
                          ? 'bg-amber-950/30 border-amber-500/80 ring-1 ring-amber-500/40 shadow-lg'
                          : 'bg-stone-800/70 hover:bg-stone-800 border-stone-700/80 hover:border-stone-600'
                      }`}
                    >
                      {/* Background Visual Tint */}
                      <div 
                        className="absolute inset-0 opacity-10 group-hover:opacity-15 transition-opacity bg-cover bg-center pointer-events-none"
                        style={{ backgroundImage: `url(${channel.visualImage})` }}
                      />

                      <div className="relative z-10 flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono uppercase bg-stone-900/90 text-amber-400 px-2 py-0.5 rounded border border-stone-700">
                              {channel.tag}
                            </span>
                            {isCurrent && (
                              <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-medium">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                                Playing
                              </span>
                            )}
                          </div>
                          <h3 className="font-bold text-sm text-stone-100 group-hover:text-amber-300 transition-colors">
                            {channel.title}
                          </h3>
                          <p className="text-xs text-stone-300 font-medium">
                            {channel.subtitle}
                          </p>
                          <p className="text-xs text-stone-400 line-clamp-2 pt-1">
                            {channel.description}
                          </p>
                        </div>

                        <button
                          className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                            isCurrent
                              ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/30'
                              : 'bg-stone-700 group-hover:bg-amber-500/90 text-stone-200 group-hover:text-stone-950'
                          }`}
                        >
                          {isCurrent ? <Square className="w-4 h-4 fill-stone-950" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Master Volume & Status Bar */}
              <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    {isMediaPlaying ? (
                      <div className="flex items-end gap-0.5 h-5 w-5 pb-0.5">
                        <span className="w-1 bg-amber-400 rounded-t h-3 animate-pulse"></span>
                        <span className="w-1 bg-amber-400 rounded-t h-5 animate-pulse delay-75"></span>
                        <span className="w-1 bg-amber-400 rounded-t h-2 animate-pulse delay-150"></span>
                        <span className="w-1 bg-amber-400 rounded-t h-4 animate-pulse delay-100"></span>
                      </div>
                    ) : (
                      <VolumeX className="w-5 h-5 text-stone-500" />
                    )}
                    <span className="text-xs font-semibold text-stone-200">
                      {isMediaPlaying ? `Playing: ${currentActiveChannel?.title}` : 'Media Synthesizer Idle'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <div className="flex items-center gap-2 flex-1 sm:w-48">
                    <Volume2 className="w-4 h-4 text-stone-400 shrink-0" />
                    <input
                      type="range"
                      id="master-volume-slider"
                      min="0"
                      max="1"
                      step="0.01"
                      value={volume}
                      onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                      className="w-full h-1.5 bg-stone-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />
                    <span className="text-[11px] font-mono text-stone-400 w-8 text-right">
                      {Math.round(volume * 100)}%
                    </span>
                  </div>

                  {isMediaPlaying ? (
                    <button
                      id="stop-audio-btn"
                      onClick={onStopMedia}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-red-500/20 text-red-300 border border-red-500/40 hover:bg-red-500/30 transition-colors cursor-pointer"
                    >
                      Stop Audio
                    </button>
                  ) : (
                    <button
                      id="quick-start-waves-btn"
                      onClick={() => onPlayChannel('beach-waves')}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-500 text-stone-950 hover:bg-amber-400 transition-colors cursor-pointer"
                    >
                      Play Beach Waves
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: LIVE BEACH & RIVER CAMS */}
          {activeTab === 'cams' && (
            <div className="space-y-4">
              {/* Cam selector buttons */}
              <div className="flex flex-wrap gap-2">
                {MEDIA_CHANNELS.filter(c => c.type === 'cam').map(cam => (
                  <button
                    key={cam.id}
                    id={`select-cam-${cam.id}`}
                    onClick={() => setSelectedCam(cam.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer flex items-center gap-2 ${
                      selectedCam === cam.id
                        ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                        : 'bg-stone-800 border-stone-700 text-stone-300 hover:bg-stone-700'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{cam.title}</span>
                  </button>
                ))}
              </div>

              {/* Cam Player Container */}
              <div className="relative rounded-2xl overflow-hidden border border-stone-700 bg-stone-950 aspect-video shadow-2xl">
                <img 
                  src={currentCam.visualImage} 
                  alt={currentCam.title} 
                  className="w-full h-full object-cover"
                />

                {/* Cam Overlay Graphics */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60 p-4 sm:p-5 flex flex-col justify-between pointer-events-none">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="bg-red-600 text-white font-bold text-[10px] px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-1.5 shadow">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
                        LIVE
                      </span>
                      <span className="bg-black/60 backdrop-blur-sm text-stone-200 text-xs px-2.5 py-0.5 rounded font-mono border border-stone-700">
                        {currentCam.title}
                      </span>
                    </div>

                    <div className="bg-black/60 backdrop-blur-sm text-stone-300 text-[11px] px-2.5 py-0.5 rounded font-mono border border-stone-700">
                      {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })} NZDT
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="bg-stone-900/90 text-amber-300 px-2.5 py-1 rounded font-medium border border-amber-500/30">
                        🌊 Swell: {PORT_WAIKATO_CONDITIONS.swellHeight}
                      </span>
                      <span className="bg-stone-900/90 text-sky-300 px-2.5 py-1 rounded font-medium border border-sky-500/30">
                        💨 Wind: {PORT_WAIKATO_CONDITIONS.windSpeed} ({PORT_WAIKATO_CONDITIONS.windDirection})
                      </span>
                      <span className="bg-stone-900/90 text-emerald-300 px-2.5 py-1 rounded font-medium border border-emerald-500/30">
                        🌡️ Water: {PORT_WAIKATO_CONDITIONS.waterTemp}
                      </span>
                    </div>
                    <p className="text-xs text-stone-300 pt-1">
                      {currentCam.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-stone-950 p-3.5 rounded-xl border border-stone-800 text-xs text-stone-400 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Info className="w-4 h-4 text-amber-400 shrink-0" />
                  Visual feed simulated from Port Waikato Coastal Station telemetry.
                </span>
                <span className="text-stone-300 font-mono">1080p 60fps</span>
              </div>
            </div>
          )}

          {/* TAB 3: MARINE & TIDE REPORT */}
          {activeTab === 'conditions' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 space-y-1">
                  <div className="text-stone-400 text-xs flex items-center gap-1.5">
                    <Waves className="w-3.5 h-3.5 text-sky-400" />
                    Next Tide
                  </div>
                  <div className="text-lg font-bold text-stone-100">
                    {PORT_WAIKATO_CONDITIONS.nextTideType} {PORT_WAIKATO_CONDITIONS.nextTideTime}
                  </div>
                  <div className="text-xs text-stone-400">Height: {PORT_WAIKATO_CONDITIONS.tideHeight}</div>
                </div>

                <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 space-y-1">
                  <div className="text-stone-400 text-xs flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-amber-400" />
                    Swell & Period
                  </div>
                  <div className="text-lg font-bold text-stone-100">
                    {PORT_WAIKATO_CONDITIONS.swellHeight}
                  </div>
                  <div className="text-xs text-stone-400">{PORT_WAIKATO_CONDITIONS.swellPeriod}</div>
                </div>

                <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 space-y-1">
                  <div className="text-stone-400 text-xs flex items-center gap-1.5">
                    <Wind className="w-3.5 h-3.5 text-teal-400" />
                    Wind
                  </div>
                  <div className="text-lg font-bold text-stone-100">
                    {PORT_WAIKATO_CONDITIONS.windSpeed}
                  </div>
                  <div className="text-xs text-stone-400">{PORT_WAIKATO_CONDITIONS.windDirection}</div>
                </div>

                <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 space-y-1">
                  <div className="text-stone-400 text-xs flex items-center gap-1.5">
                    <Sun className="w-3.5 h-3.5 text-orange-400" />
                    Sunset Today
                  </div>
                  <div className="text-lg font-bold text-stone-100">
                    {PORT_WAIKATO_CONDITIONS.sunsetTime}
                  </div>
                  <div className="text-xs text-stone-400">Sunset Beach Point</div>
                </div>
              </div>

              {/* River Bar Hazard Advisory */}
              <div className="bg-amber-950/40 border border-amber-500/40 p-4 rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
                  <Info className="w-4 h-4 text-amber-400" />
                  Waikato River Bar Crossing Advisory
                </div>
                <p className="text-xs text-amber-200/90 leading-relaxed">
                  The Port Waikato river bar is a dynamic navigable water body with shifting sand shoals. 
                  Always check visual conditions 3 hours either side of high tide, wear certified lifejackets, and log your bar crossing with Coastguard Radio VHF Channel 80.
                </p>
                <div className="pt-1 flex items-center gap-2 text-xs font-semibold text-amber-400">
                  <span>Current Bar Status:</span>
                  <span className="bg-amber-500/20 px-2 py-0.5 rounded border border-amber-500/30">
                    {PORT_WAIKATO_CONDITIONS.riverBarStatus}
                  </span>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-stone-800 bg-stone-950 flex items-center justify-between text-xs text-stone-400">
          <span>Port Waikato • Te Pūaha o Waikato Master Media Stream</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 font-medium transition-colors cursor-pointer"
          >
            Close Media Chooser
          </button>
        </div>
      </div>
    </div>
  );
};

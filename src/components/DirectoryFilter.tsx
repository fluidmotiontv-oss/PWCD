import React from 'react';
import { 
  Search, 
  X, 
  LayoutGrid, 
  Tent, 
  Shirt, 
  Utensils, 
  Wrench, 
  Compass, 
  Palette, 
  ShieldCheck,
  SlidersHorizontal,
  Flame
} from 'lucide-react';
import { BusinessCategory } from '../types';
import { CATEGORIES_CONFIG } from '../data/directoryData';

interface DirectoryFilterProps {
  selectedCategory: BusinessCategory;
  onSelectCategory: (category: BusinessCategory) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  categoryCounts: { [key: string]: number };
  totalCount: number;
  openOnly: boolean;
  onToggleOpenOnly: () => void;
}

export const DirectoryFilter: React.FC<DirectoryFilterProps> = ({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  categoryCounts,
  totalCount,
  openOnly,
  onToggleOpenOnly
}) => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shirt': return <Shirt className="w-4 h-4" />;
      case 'Tent': return <Tent className="w-4 h-4" />;
      case 'Utensils': return <Utensils className="w-4 h-4" />;
      case 'Wrench': return <Wrench className="w-4 h-4" />;
      case 'Compass': return <Compass className="w-4 h-4" />;
      case 'Palette': return <Palette className="w-4 h-4" />;
      case 'ShieldCheck': return <ShieldCheck className="w-4 h-4" />;
      default: return <LayoutGrid className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-4">
      {/* Search & Quick Controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        {/* Search Field */}
        <div className="relative w-full sm:max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
          <input
            type="text"
            id="directory-search-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Port Waikato businesses, campground, trades, food, merch..."
            className="w-full pl-10 pr-9 py-2.5 bg-white border border-stone-300 rounded-xl text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all shadow-xs"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 p-0.5"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Quick Highlights / Toggles */}
        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <button
            id="quick-filter-peedub-btn"
            onClick={() => onSelectCategory(selectedCategory === 'merch_apparel' ? 'all' : 'merch_apparel')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 flex items-center gap-1.5 transition-all cursor-pointer border ${
              selectedCategory === 'merch_apparel'
                ? 'bg-amber-500 text-stone-950 border-amber-600 shadow-xs'
                : 'bg-stone-100 hover:bg-stone-200 text-stone-800 border-stone-300'
            }`}
          >
            <Flame className="w-3.5 h-3.5 text-amber-600" />
            <span>Pee Dub Hoodies & Hats</span>
          </button>

          <button
            id="quick-filter-campground-btn"
            onClick={() => onSelectCategory(selectedCategory === 'stays_camping' ? 'all' : 'stays_camping')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 flex items-center gap-1.5 transition-all cursor-pointer border ${
              selectedCategory === 'stays_camping'
                ? 'bg-amber-500 text-stone-950 border-amber-600 shadow-xs'
                : 'bg-stone-100 hover:bg-stone-200 text-stone-800 border-stone-300'
            }`}
          >
            <Tent className="w-3.5 h-3.5 text-emerald-600" />
            <span>Campground</span>
          </button>

          <button
            id="filter-open-now-btn"
            onClick={onToggleOpenOnly}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium shrink-0 flex items-center gap-1.5 transition-all cursor-pointer border ${
              openOnly
                ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                : 'bg-white hover:bg-stone-50 text-stone-700 border-stone-300'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${openOnly ? 'bg-white' : 'bg-emerald-500'}`}></span>
            <span>Open Now</span>
          </button>
        </div>
      </div>

      {/* Category Pills Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 pt-0.5 no-scrollbar">
        {CATEGORIES_CONFIG.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          const count = cat.id === 'all' ? totalCount : (categoryCounts[cat.id] || 0);

          return (
            <button
              key={cat.id}
              id={`category-tab-${cat.id}`}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold shrink-0 flex items-center gap-2 transition-all cursor-pointer border ${
                isSelected
                  ? 'bg-stone-900 text-stone-100 border-stone-900 shadow-xs ring-1 ring-stone-900'
                  : 'bg-white hover:bg-stone-100 text-stone-700 border-stone-200 hover:border-stone-300'
              }`}
            >
              <span className={isSelected ? 'text-amber-400' : 'text-stone-500'}>
                {getCategoryIcon(cat.icon)}
              </span>
              <span>{cat.label}</span>
              <span
                className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                  isSelected
                    ? 'bg-stone-800 text-amber-300'
                    : 'bg-stone-100 text-stone-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

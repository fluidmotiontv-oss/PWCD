import React from 'react';
import { 
  MapPin, 
  Phone, 
  Star, 
  ChevronRight, 
  Clock, 
  Sparkles, 
  ShieldCheck,
  ShoppingBag,
  Tent
} from 'lucide-react';
import { BusinessListing } from '../types';

interface BusinessCardProps {
  business: BusinessListing;
  onSelect: (business: BusinessListing) => void;
}

export const BusinessCard: React.FC<BusinessCardProps> = ({
  business,
  onSelect
}) => {
  return (
    <div
      id={`business-card-${business.id}`}
      onClick={() => onSelect(business)}
      className="group bg-white rounded-2xl border border-stone-200/90 hover:border-amber-400/80 shadow-xs hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col cursor-pointer"
    >
      {/* Image Header with Badges */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-stone-100">
        <img
          src={business.image}
          alt={business.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <span className="bg-stone-900/85 backdrop-blur-xs text-amber-300 text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-stone-700/50 shadow-xs">
            {business.categoryLabel}
          </span>

          {business.isOpenNow ? (
            <span className="bg-emerald-600/90 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
              Open Now
            </span>
          ) : (
            <span className="bg-stone-800/80 text-stone-300 text-[10px] font-medium px-2 py-0.5 rounded-full">
              Closed
            </span>
          )}
        </div>

        {/* Highlight badge if Pee Dub or Campground */}
        {business.badges && business.badges.length > 0 && (
          <div className="absolute bottom-2.5 left-3 flex flex-wrap gap-1">
            <span className="bg-amber-500 text-stone-950 text-[10px] font-extrabold px-2 py-0.5 rounded-md shadow-xs">
              {business.badges[0]}
            </span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          {/* Rating and Town */}
          <div className="flex items-center justify-between text-xs text-stone-500">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
              <span className="font-bold text-stone-800">{business.rating.toFixed(1)}</span>
              <span>({business.reviewCount})</span>
            </div>
            {business.established && (
              <span className="text-[11px] font-mono text-stone-400">
                {business.established}
              </span>
            )}
          </div>

          {/* Business Title */}
          <h3 className="text-base sm:text-lg font-bold text-stone-900 group-hover:text-amber-800 transition-colors font-serif leading-snug">
            {business.name}
          </h3>

          {/* Tagline */}
          <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
            {business.tagline}
          </p>

          {/* Feature Badges */}
          <div className="flex flex-wrap gap-1 pt-1.5">
            {business.features.slice(0, 3).map((feat, idx) => (
              <span
                key={idx}
                className="text-[10px] bg-stone-100 text-stone-700 font-medium px-2 py-0.5 rounded-md border border-stone-200"
              >
                {feat}
              </span>
            ))}
            {business.features.length > 3 && (
              <span className="text-[10px] text-stone-400 px-1 py-0.5">
                +{business.features.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Footer & Action Button */}
        <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1.5 text-stone-500 truncate">
            <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" />
            <span className="truncate">{business.address.split(',')[0]}</span>
          </div>

          <div className="inline-flex items-center gap-1 text-xs font-bold text-stone-900 group-hover:text-amber-700 transition-colors shrink-0">
            <span>Profile</span>
            <ChevronRight className="w-4 h-4 text-amber-600 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
};

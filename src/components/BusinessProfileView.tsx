import React, { useState } from 'react';
import { 
  ArrowLeft, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  Star, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  Share2, 
  Heart, 
  Calendar, 
  Send, 
  ShoppingBag, 
  Tent, 
  Wrench, 
  Utensils, 
  Flame, 
  Info,
  Check
} from 'lucide-react';
import { BusinessListing, ProductItem } from '../types';

interface BusinessProfileViewProps {
  business: BusinessListing;
  onBack: () => void;
  onSelectTown: () => void;
}

export const BusinessProfileView: React.FC<BusinessProfileViewProps> = ({
  business,
  onBack,
  onSelectTown
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [inquirySent, setInquirySent] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [savedFavorite, setSavedFavorite] = useState(false);

  const images = business.gallery && business.gallery.length > 0 
    ? business.gallery 
    : [business.image];

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inquiryName && inquiryEmail) {
      setInquirySent(true);
      setTimeout(() => {
        setInquirySent(false);
        setInquiryName('');
        setInquiryEmail('');
        setInquiryMessage('');
        setSelectedProduct(null);
      }, 3500);
    }
  };

  const isPeeDubMerch = business.id === 'pee-dub-hoodies-hats';
  const isCampground = business.id === 'port-waikato-holiday-park';

  return (
    <div className="min-h-screen bg-stone-50 pb-20 animate-in fade-in duration-200">
      {/* Top Breadcrumbs & Back Navigation Bar */}
      <div className="bg-white border-b border-stone-200 sticky top-[69px] z-30 shadow-2xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <button
            id="back-to-directory-btn"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-bold text-stone-700 hover:text-amber-600 bg-stone-100 hover:bg-stone-200 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Port Waikato Directory</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSavedFavorite(!savedFavorite)}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                savedFavorite 
                  ? 'bg-rose-50 border-rose-200 text-rose-600' 
                  : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
              }`}
              title="Save to favorites"
            >
              <Heart className={`w-4 h-4 ${savedFavorite ? 'fill-rose-500' : ''}`} />
            </button>
            <button
              onClick={() => {
                if (navigator.clipboard) {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Profile link copied to clipboard!');
                }
              }}
              className="p-2 rounded-lg border border-stone-200 text-stone-600 hover:bg-stone-100 transition-colors cursor-pointer"
              title="Share profile"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        
        {/* HERO SECTION: Gallery & Profile Overview */}
        <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden p-5 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Gallery Left Column */}
            <div className="lg:col-span-7 space-y-3">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-stone-900 shadow-inner">
                <img
                  src={images[activeImageIndex]}
                  alt={business.name}
                  className="w-full h-full object-cover transition-all duration-300"
                />
                
                {/* Image Overlay Tag */}
                <div className="absolute bottom-3 left-3 bg-stone-900/85 backdrop-blur-xs text-white text-xs font-semibold px-3 py-1 rounded-lg border border-stone-700">
                  Photo {activeImageIndex + 1} of {images.length}
                </div>
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex gap-2.5 overflow-x-auto pb-1">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-20 h-14 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                        activeImageIndex === idx
                          ? 'border-amber-500 scale-95 shadow'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Business Bio & Info Right Column */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                
                {/* Category & Verified Badge */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-amber-100 text-amber-900 text-xs font-bold px-3 py-1 rounded-lg border border-amber-200">
                    {business.categoryLabel}
                  </span>
                  
                  <span className="bg-emerald-50 text-emerald-700 text-xs font-semibold px-2.5 py-1 rounded-lg border border-emerald-200 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    Verified Local
                  </span>

                  {business.isOpenNow ? (
                    <span className="bg-emerald-600 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                      Open Today
                    </span>
                  ) : (
                    <span className="bg-stone-200 text-stone-700 text-[11px] font-medium px-2 py-0.5 rounded-full">
                      Closed Now
                    </span>
                  )}
                </div>

                {/* Name */}
                <h1 className="text-2xl sm:text-3xl font-black text-stone-900 font-serif tracking-tight leading-tight">
                  {business.name}
                </h1>

                {/* Rating & Reviews */}
                <div className="flex items-center gap-2 text-sm text-stone-600">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                    <span className="font-bold text-stone-900">{business.rating.toFixed(1)}</span>
                    <span className="text-stone-500 font-medium">({business.reviewCount} reviews)</span>
                  </div>
                  {business.established && (
                    <>
                      <span>•</span>
                      <span className="font-mono text-xs text-stone-500">{business.established}</span>
                    </>
                  )}
                </div>

                {/* Tagline */}
                <p className="text-sm text-stone-700 leading-relaxed font-medium">
                  {business.tagline}
                </p>

                {/* Badges / Highlights */}
                {business.badges && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {business.badges.map((b, i) => (
                      <span
                        key={i}
                        className="bg-stone-100 text-stone-800 text-xs font-semibold px-2.5 py-1 rounded-lg border border-stone-200"
                      >
                        ✨ {b}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Direct Quick Contact Actions */}
              <div className="pt-4 border-t border-stone-200 space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={`tel:${business.phone}`}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-stone-900 text-white font-bold text-xs hover:bg-stone-800 transition-colors shadow-xs"
                  >
                    <Phone className="w-4 h-4 text-amber-400" />
                    <span>Call {business.phone.split(' ')[0]}</span>
                  </a>

                  <a
                    href={`mailto:${business.email}`}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs hover:bg-amber-400 transition-colors shadow-xs"
                  >
                    <Mail className="w-4 h-4 text-stone-950" />
                    <span>Email Business</span>
                  </a>
                </div>

                {business.website && (
                  <a
                    href={business.website}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-stone-100 text-stone-800 font-semibold text-xs hover:bg-stone-200 transition-colors"
                  >
                    <Globe className="w-4 h-4 text-stone-600" />
                    <span>Visit Official Website</span>
                  </a>
                )}
              </div>

            </div>

          </div>
        </div>

        {/* SPECIAL MODULE: PEE DUB HOODIES & HATS SHOWCASE */}
        {isPeeDubMerch && business.products && (
          <div className="bg-stone-900 text-stone-100 rounded-3xl p-6 sm:p-8 border border-stone-800 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-stone-800 pb-5">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-amber-500 text-stone-950 rounded-2xl font-black text-xl shadow-md">
                  PW
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl sm:text-2xl font-bold font-serif text-stone-100">
                      Pee Dub Official Merch Collection
                    </h2>
                    <span className="bg-amber-500/20 text-amber-300 text-xs font-mono px-2 py-0.5 rounded border border-amber-500/30">
                      Port Waikato Range
                    </span>
                  </div>
                  <p className="text-xs text-stone-400">
                    Heavyweight fleece hoodies, vintage corduroy caps, and coastal beanies. Reserve online or pick up at the beach store.
                  </p>
                </div>
              </div>
            </div>

            {/* Product Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {business.products.map((item) => (
                <div
                  key={item.id}
                  id={`product-card-${item.id}`}
                  className="bg-stone-800/80 rounded-2xl border border-stone-700/80 p-4 flex flex-col justify-between space-y-3 group hover:border-amber-500 transition-all"
                >
                  <div className="space-y-3">
                    <div className="relative aspect-square rounded-xl overflow-hidden bg-stone-950">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {item.badge && (
                        <span className="absolute top-2 left-2 bg-amber-500 text-stone-950 text-[10px] font-extrabold px-2 py-0.5 rounded shadow">
                          {item.badge}
                        </span>
                      )}
                      <span className="absolute bottom-2 right-2 bg-stone-900/90 text-stone-200 text-xs font-bold px-2 py-1 rounded">
                        {item.price}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-bold text-sm text-stone-100 group-hover:text-amber-400 transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-xs text-stone-400 line-clamp-2 pt-1">
                        {item.description}
                      </p>
                    </div>

                    {/* Sizes chips */}
                    {item.sizes && (
                      <div className="space-y-1">
                        <div className="text-[10px] font-mono text-stone-400 uppercase">Available Sizes:</div>
                        <div className="flex flex-wrap gap-1">
                          {item.sizes.map((s, idx) => (
                            <span key={idx} className="text-[10px] bg-stone-900 text-stone-300 px-1.5 py-0.5 rounded border border-stone-700">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      setSelectedProduct(item);
                      if (item.sizes && item.sizes.length > 0) setSelectedSize(item.sizes[0]);
                      if (item.colors && item.colors.length > 0) setSelectedColor(item.colors[0]);
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Reserve / Order Inquiries</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SPECIAL MODULE: PORT WAIKATO CAMPGROUND BOOKING & SITES */}
        {isCampground && business.services && (
          <div className="bg-emerald-950/20 rounded-3xl p-6 sm:p-8 border border-emerald-800/40 shadow-md space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-emerald-900/40 pb-5">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-emerald-600 text-white rounded-2xl shadow-md">
                  <Tent className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold font-serif text-stone-900">
                    Campsite & Cabin Accommodation
                  </h2>
                  <p className="text-xs text-stone-600">
                    Direct access to Waikato river estuary and Sunset Beach. Powered motorhome sites, tent grass pitches & tourist flats.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {business.services.map((srv, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-emerald-200/80 p-5 space-y-2 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-base text-stone-900 font-serif">
                      {srv.title}
                    </h3>
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-lg shrink-0">
                      {srv.pricingInfo}
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {srv.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SERVICES / MENU / OFFERINGS FOR OTHER LISTINGS */}
        {!isPeeDubMerch && !isCampground && business.services && business.services.length > 0 && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-5">
            <h2 className="text-xl font-bold font-serif text-stone-900 flex items-center gap-2">
              <Wrench className="w-5 h-5 text-amber-500" />
              <span>Services & Offerings</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {business.services.map((srv, idx) => (
                <div
                  key={idx}
                  className="bg-stone-50 rounded-2xl border border-stone-200 p-4 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-sm text-stone-900">
                      {srv.title}
                    </h3>
                    {srv.pricingInfo && (
                      <span className="bg-amber-100 text-amber-900 text-xs font-bold px-2 py-0.5 rounded">
                        {srv.pricingInfo}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {srv.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DETAILS GRID: Story, Location & Operating Hours */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Story & Features (2 Cols) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-4">
              <h2 className="text-xl font-bold font-serif text-stone-900">
                About {business.name}
              </h2>
              
              <div className="text-sm text-stone-700 leading-relaxed space-y-3">
                <p>{business.longStory}</p>
              </div>

              {/* Key Features List */}
              <div className="pt-4 border-t border-stone-100 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 font-mono">
                  Features & Highlights
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {business.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-xs font-medium text-stone-800 bg-stone-50 p-2.5 rounded-xl border border-stone-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Direct Message / Quote Request Form */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold font-serif text-stone-900 flex items-center gap-2">
                  <Send className="w-4 h-4 text-amber-500" />
                  <span>Send Direct Message or Inquiry</span>
                </h2>
                <span className="text-xs text-stone-500">Replies usually within 24 hours</span>
              </div>

              {inquirySent ? (
                <div className="p-4 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-2xl flex items-center gap-3">
                  <Check className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div className="text-xs">
                    <strong>Inquiry Sent!</strong> Your message has been routed to {business.name}. They will get back to you at {inquiryEmail}.
                  </div>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        placeholder="e.g. Sam Taylor"
                        className="w-full px-3.5 py-2 text-xs bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">Email / Phone</label>
                      <input
                        type="text"
                        required
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        placeholder="e.g. sam@gmail.com or 021..."
                        className="w-full px-3.5 py-2 text-xs bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Message or Dates</label>
                    <textarea
                      rows={3}
                      value={inquiryMessage}
                      onChange={(e) => setInquiryMessage(e.target.value)}
                      placeholder={`Ask about bookings, custom orders, quotes, or product sizing...`}
                      className="w-full px-3.5 py-2 text-xs bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 text-amber-400" />
                    <span>Submit Inquiry to {business.name}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Location & Hours Table */}
          <div className="space-y-6">
            
            {/* Address & Map Info */}
            <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-stone-700 font-mono flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-amber-500" />
                <span>Location & Contact</span>
              </h3>

              <div className="space-y-3 text-xs text-stone-700">
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                  <div className="font-semibold text-stone-900">Address</div>
                  <div>{business.address}</div>
                </div>

                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                  <div className="font-semibold text-stone-900">Phone</div>
                  <a href={`tel:${business.phone}`} className="text-amber-700 font-bold hover:underline">
                    {business.phone}
                  </a>
                </div>

                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                  <div className="font-semibold text-stone-900">Email</div>
                  <a href={`mailto:${business.email}`} className="text-stone-700 hover:underline">
                    {business.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Hours Table */}
            <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-stone-700 font-mono flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-500" />
                <span>Opening Hours</span>
              </h3>

              <div className="space-y-2 text-xs">
                {Object.entries(business.hours).map(([day, hrs], idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between py-1.5 border-b border-stone-100 last:border-0"
                  >
                    <span className="font-medium text-stone-600">{day}</span>
                    <span className="font-semibold text-stone-900">{hrs}</span>
                  </div>
                ))}
              </div>

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200/80 text-[11px] text-amber-900 flex items-start gap-2">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p>
                  Hours may vary slightly on public holidays or severe coastal storm warnings.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* MERCH RESERVE MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in">
          <div className="bg-stone-900 border border-stone-700 rounded-2xl w-full max-w-md p-6 text-stone-100 space-y-4 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-mono text-amber-400 uppercase">Pee Dub Apparel Hold</span>
                <h3 className="text-base font-bold text-stone-100 font-serif">{selectedProduct.name}</h3>
                <p className="text-xs text-amber-300 font-bold">{selectedProduct.price}</p>
              </div>
              <button
                onClick={() => setSelectedProduct(null)}
                className="text-stone-400 hover:text-stone-200"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              {selectedProduct.sizes && (
                <div>
                  <label className="block text-stone-400 mb-1">Select Size:</label>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProduct.sizes.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`px-3 py-1 rounded-lg border text-xs font-semibold cursor-pointer ${
                          selectedSize === sz
                            ? 'bg-amber-500 text-stone-950 border-amber-500'
                            : 'bg-stone-800 text-stone-300 border-stone-700 hover:bg-stone-700'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {selectedProduct.colors && (
                <div>
                  <label className="block text-stone-400 mb-1">Select Colourway:</label>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProduct.colors.map((c) => (
                      <button
                        key={c}
                        onClick={() => setSelectedColor(c)}
                        className={`px-3 py-1 rounded-lg border text-xs font-semibold cursor-pointer ${
                          selectedColor === c
                            ? 'bg-amber-500 text-stone-950 border-amber-500'
                            : 'bg-stone-800 text-stone-300 border-stone-700 hover:bg-stone-700'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <form onSubmit={handleInquirySubmit} className="space-y-2 pt-2 border-t border-stone-800">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={inquiryName}
                  onChange={(e) => setInquiryName(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-950 border border-stone-700 rounded-lg text-xs text-stone-100"
                />
                <input
                  type="text"
                  required
                  placeholder="Phone or Email (for collection / shipping)"
                  value={inquiryEmail}
                  onChange={(e) => setInquiryEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-950 border border-stone-700 rounded-lg text-xs text-stone-100"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 bg-amber-500 text-stone-950 font-bold text-xs rounded-xl hover:bg-amber-400 transition-colors"
                >
                  Hold Item & Notify Pee Dub Crew
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

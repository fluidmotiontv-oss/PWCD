import React, { useState } from 'react';
import { X, PlusCircle, Check, Building2, MapPin, Sparkles } from 'lucide-react';
import { BusinessListing, BusinessCategory, TownId } from '../types';
import { CATEGORIES_CONFIG, TOWNS_DATA } from '../data/directoryData';

interface AddBusinessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddListing: (listing: BusinessListing) => void;
  currentTownId: TownId;
}

export const AddBusinessModal: React.FC<AddBusinessModalProps> = ({
  isOpen,
  onClose,
  onAddListing,
  currentTownId
}) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<BusinessCategory>('food_drink');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [featuresInput, setFeaturesInput] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const catObj = CATEGORIES_CONFIG.find(c => c.id === category);

    const newListing: BusinessListing = {
      id: `custom-${Date.now()}`,
      townId: currentTownId,
      name: name.trim(),
      category: category,
      categoryLabel: catObj ? catObj.label : 'Local Business',
      tagline: tagline.trim() || 'Local service & business in Port Waikato',
      description: description.trim() || 'Providing friendly service to the Port Waikato community.',
      longStory: description.trim() || 'Dedicated local provider serving residents and visitors across the region.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'
      ],
      address: address.trim() || 'Port Waikato',
      phone: phone.trim() || '09 232 0000',
      email: email.trim() || 'contact@localbiz.co.nz',
      website: website.trim() || undefined,
      hours: {
        'Monday - Friday': '8:30 AM - 5:00 PM',
        'Saturday - Sunday': '9:00 AM - 4:00 PM'
      },
      isOpenNow: true,
      features: featuresInput
        ? featuresInput.split(',').map(s => s.trim()).filter(Boolean)
        : ['Locally Owned', 'Friendly Service', 'Port Waikato Region'],
      rating: 5.0,
      reviewCount: 1,
      established: 'New Listing'
    };

    onAddListing(newListing);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in">
      <div 
        id="add-business-modal"
        className="bg-white border border-stone-200 rounded-3xl w-full max-w-xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-stone-900"
      >
        {/* Header */}
        <div className="p-5 border-b border-stone-200 bg-stone-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500 text-stone-950">
              <PlusCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-serif text-stone-900">
                List Your Business / Service
              </h2>
              <p className="text-xs text-stone-500">
                Free community directory listing for Port Waikato (and scalable to Tuakau/Pukekohe)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-4">
          {submitted ? (
            <div className="p-8 text-center space-y-3 bg-emerald-50 rounded-2xl border border-emerald-200">
              <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
                <Check className="w-6 h-6 stroke-[3]" />
              </div>
              <h3 className="text-lg font-bold text-emerald-900 font-serif">Listing Published!</h3>
              <p className="text-xs text-emerald-700">
                {name} is now live in the Port Waikato community directory.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Business / Service / Trade Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sunset Point Bakery or Waikato Dune Charters"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-amber-500 text-stone-900 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as BusinessCategory)}
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-amber-500 text-stone-900"
                  >
                    {CATEGORIES_CONFIG.filter(c => c.id !== 'all').map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Phone Number *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 021 123 4567 or 09 232..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Tagline (One sentence hook)</label>
                <input
                  type="text"
                  placeholder="e.g. Fresh wood-fired pizzas, sourdough and cold drinks"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Detailed Description / Story</label>
                <textarea
                  rows={3}
                  placeholder="Tell the community what you offer, local experience, special services..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Address / Street in Port Waikato</label>
                  <input
                    type="text"
                    placeholder="e.g. 45 Maunsell Rd or Wharf area"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3.5 py-2 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="contact@mybusiness.co.nz"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Key Features (comma separated)</label>
                <input
                  type="text"
                  placeholder="e.g. Free Quotes, Off-grid Solar, Locally Owned, Card Accepted"
                  value={featuresInput}
                  onChange={(e) => setFeaturesInput(e.target.value)}
                  className="w-full px-3.5 py-2 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold shadow"
                >
                  Publish Listing
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

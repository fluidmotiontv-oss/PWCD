export type TownId = 'port-waikato' | 'tuakau' | 'pukekohe';

export interface Town {
  id: TownId;
  name: string;
  region: string;
  status: 'active' | 'upcoming';
  tagline: string;
  description: string;
  population: string;
  features: string[];
}

export type BusinessCategory =
  | 'all'
  | 'stays_camping'
  | 'merch_apparel'
  | 'food_drink'
  | 'trades_services'
  | 'surf_outdoors'
  | 'art_gallery'
  | 'community_safety';

export interface ProductItem {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
  inStock: boolean;
  category?: string;
  sizes?: string[];
  colors?: string[];
  badge?: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  pricingInfo?: string;
}

export interface BusinessListing {
  id: string;
  townId: TownId;
  name: string;
  category: BusinessCategory;
  categoryLabel: string;
  tagline: string;
  description: string;
  longStory: string;
  image: string;
  gallery: string[];
  address: string;
  phone: string;
  email: string;
  website?: string;
  hours: { [day: string]: string };
  isOpenNow: boolean;
  features: string[];
  badges?: string[];
  rating: number;
  reviewCount: number;
  featured?: boolean;
  products?: ProductItem[];
  services?: ServiceItem[];
  amenities?: string[];
  notice?: string;
  established?: string;
}

export type MediaChannelType = 'audio_waves' | 'audio_river' | 'music_dub' | 'music_sunset' | 'webcam_beach' | 'webcam_river';

export interface MediaChannel {
  id: string;
  type: 'ambient' | 'music' | 'cam';
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  audioFrequency?: number;
  ambientType?: 'beach_surf' | 'river_flow' | 'coastal_breeze';
  musicStyle?: 'kiwi_dub' | 'sunset_acoustic' | 'coastal_chill';
  visualImage?: string;
  liveStatusText?: string;
  aspect?: string;
}

export interface MarineConditions {
  tideState: 'Rising' | 'High' | 'Falling' | 'Low';
  nextTideTime: string;
  nextTideType: 'High' | 'Low';
  tideHeight: string;
  waterTemp: string;
  swellHeight: string;
  swellPeriod: string;
  windSpeed: string;
  windDirection: string;
  riverBarStatus: 'Caution - Moderate Chop' | 'Hazardous' | 'Good Conditions';
  sunsetTime: string;
}

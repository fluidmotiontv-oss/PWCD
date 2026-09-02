import { BusinessListing, Town, MarineConditions, MediaChannel, BusinessCategory } from '../types';

export const TOWNS_DATA: Town[] = [
  {
    id: 'port-waikato',
    name: 'Port Waikato',
    region: 'Waikato District',
    status: 'active',
    tagline: 'Where the mighty river meets the Tasman surf',
    description: 'Iconic west coast haven famous for Sunset Beach, black sand dunes, river whitebaiting, local surf culture, and relaxed rural coastal living.',
    population: 'Approx. 1,200 residents',
    features: ['Sunset Beach Surf Break', 'Waikato River Mouth', 'Holiday Park & Camp', 'Pee Dub Community', 'Sand Dunes & Limestone']
  },
  {
    id: 'tuakau',
    name: 'Tuakau',
    region: 'Waikato District',
    status: 'upcoming',
    tagline: 'Historic rural gateway town on the riverbanks',
    description: 'Vibrant rural service hub connecting North Waikato farming communities with historic hotels, markets, and river recreation.',
    population: 'Approx. 6,100 residents',
    features: ['Historic Tuakau Hotel', 'Tuakau Bridge', 'Market Gardens', 'Main Street Heritage']
  },
  {
    id: 'pukekohe',
    name: 'Pukekohe',
    region: 'Franklin / South Auckland',
    status: 'upcoming',
    tagline: 'Rich volcanic soil, motorsport & bustling commercial heart',
    description: 'Major regional town center with rich market gardening, boutique shopping, artisan cafes, and trade services.',
    population: 'Approx. 34,000 residents',
    features: ['King Street Boutiques', 'Motorsport Park', 'Growers Produce Hub', 'Vibrant Dining']
  }
];

export const PORT_WAIKATO_CONDITIONS: MarineConditions = {
  tideState: 'Rising',
  nextTideTime: '3:15 PM',
  nextTideType: 'High',
  tideHeight: '2.8m',
  waterTemp: '19.5°C',
  swellHeight: '1.4 - 1.8m',
  swellPeriod: '12s SW',
  windSpeed: '14 knots',
  windDirection: 'WNW Onshore Breeze',
  riverBarStatus: 'Caution - Moderate Chop',
  sunsetTime: '6:24 PM'
};

export const MEDIA_CHANNELS: MediaChannel[] = [
  {
    id: 'beach-waves',
    type: 'ambient',
    title: 'Sunset Beach Rolling Surf',
    subtitle: 'Tasman Sea Waves & Black Sand Breeze',
    tag: 'Live Soundscape',
    description: 'Generative ocean swell, rhythmic breaking white-water, and coastal wind calibrated to the current Port Waikato swell report.',
    ambientType: 'beach_surf',
    visualImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    liveStatusText: 'Active • 1.6m Swell @ 12s'
  },
  {
    id: 'river-estuary',
    type: 'ambient',
    title: 'Waikato River Estuary Waters',
    subtitle: 'Gentle Tidal River Flow & Shore Birds',
    tag: 'Estuary Vibes',
    description: 'Serene tidal stream flow, gentle reed rustle, and river bank ambiance as the mighty Waikato meets the sea.',
    ambientType: 'river_flow',
    visualImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    liveStatusText: 'Active • Outgoing Tide 0.8 kts'
  },
  {
    id: 'kiwi-dub-mix',
    type: 'music',
    title: 'Pee Dub Summer Dub & Reggae Mix',
    subtitle: 'Aotearoa Roots, Dub Chords & Chilled Grooves',
    tag: 'Music Mix',
    description: 'Warm basslines, skanking offbeat keys, and seaside reverb loops inspired by classic NZ summer festivals.',
    musicStyle: 'kiwi_dub',
    visualImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    liveStatusText: 'Live Synth Loop • 82 BPM'
  },
  {
    id: 'sunset-acoustic',
    type: 'music',
    title: 'Cobblestone & Driftwood Sunset Beats',
    subtitle: 'Relaxed Lo-Fi & Warm Guitars',
    tag: 'Sunset Session',
    description: 'Mellow coastal vibes crafted for watching the sky turn pink and gold over Sunset Beach point.',
    musicStyle: 'sunset_acoustic',
    visualImage: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?auto=format&fit=crop&w=1200&q=80',
    liveStatusText: 'Playing • Golden Hour Channel'
  },
  {
    id: 'cam-sunset-beach',
    type: 'cam',
    title: 'Sunset Beach & Surf Break Cam',
    subtitle: 'Live Visual Condition Monitor',
    tag: 'Live Beach Cam',
    description: 'High definition feed overlooking the Sunset Beach car park, main peak surf break, and rugged south cliffs.',
    visualImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    liveStatusText: 'LIVE FEED • 1080p 60fps'
  },
  {
    id: 'cam-river-bar',
    type: 'cam',
    title: 'Waikato River Bar & Wharf Crossing Cam',
    subtitle: 'Safety & Marine Navigation View',
    tag: 'River Bar Cam',
    description: 'Essential viewing for boaties, whitebaiters, and fishermen before attempting the notorious Port Waikato river bar.',
    visualImage: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80',
    liveStatusText: 'LIVE SAFETY FEED • Bar status updated'
  }
];

export const INITIAL_BUSINESSES: BusinessListing[] = [
  {
    id: 'pee-dub-hoodies-hats',
    townId: 'port-waikato',
    name: 'Pee Dub Hoodies & Hats',
    category: 'merch_apparel',
    categoryLabel: 'Merch & Apparel',
    tagline: 'Official Port Waikato local threads, vintage caps, heavy hoodies & coastal gear',
    description: 'The authentic local clothing label born on the black sands of Sunset Beach. Premium heavyweight organic hoodies, corduroy snapbacks, fisherman beanies, and tees.',
    longStory: `Pee Dub (PW) Apparel began right here in the Port Waikato settlement, inspired by the rugged west coast elements, salt spray, and close-knit bach community. Every garment is crafted with durable, weather-resistant heavyweight fleece, double-stitched hems, and embroidered with the classic Port Waikato geographic coordinates or our iconic crest. Whether you're standing on the dunes checking the morning swell or sitting round a beach bonfire, Pee Dub keeps you warm in true local style.`,
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80'
    ],
    address: '14 Maunsell Road (Beach Store Pop-up & Local Delivery), Port Waikato',
    phone: '021 849 203',
    email: 'crew@peedubapparel.co.nz',
    website: 'https://peedub.co.nz',
    hours: {
      'Monday - Friday': '9:00 AM - 5:00 PM',
      'Saturday': '8:30 AM - 6:00 PM',
      'Sunday': '8:30 AM - 5:00 PM',
      'Public Holidays': 'Open All Day'
    },
    isOpenNow: true,
    features: ['Local Bach Delivery', 'Heavyweight 400gsm Fleece', 'Eco Screenprinted', 'Custom Embroidery', 'Youth & Adult Sizes'],
    badges: ['Pee Dub Original', 'Local Favorite', 'Top Merch'],
    rating: 4.9,
    reviewCount: 68,
    featured: true,
    established: 'Est. 2018',
    products: [
      {
        id: 'pd-hoodie-sunset-black',
        name: 'Pee Dub "Sunset Beach" Heavy Pullover Hoodie',
        price: '$95 NZD',
        description: 'Ultra-warm 420gsm brushed organic cotton fleece with embroidered chest badge and back coordinates (37.3881° S, 174.7214° E).',
        image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80',
        inStock: true,
        category: 'Hoodies',
        sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
        colors: ['Washed Black', 'Sand Dune Taupe', 'River Mist Olive', 'Ocean Navy'],
        badge: 'Best Seller'
      },
      {
        id: 'pd-cord-hat',
        name: 'Port Waikato Vintage Corduroy Snapback',
        price: '$45 NZD',
        description: 'Unstructured 6-panel corduroy cap with stitched woven Pee Dub logo and brass buckle adjuster.',
        image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=600&q=80',
        inStock: true,
        category: 'Hats',
        sizes: ['One Size Fits All'],
        colors: ['Mustard Gold', 'Dark Forest', 'Charcoal Slate', 'Dusty Clay'],
        badge: 'Staff Pick'
      },
      {
        id: 'pd-fisherman-beanie',
        name: 'PW Black Sand Ribbed Fisherman Beanie',
        price: '$35 NZD',
        description: '100% merino blend double-folded ribbed beanie built for chilly dawn surf checks.',
        image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=600&q=80',
        inStock: true,
        category: 'Hats',
        sizes: ['One Size'],
        colors: ['Black Sand', 'Burnt Amber', 'Salt White'],
        badge: 'New Arrival'
      },
      {
        id: 'pd-classic-tee',
        name: 'Pee Dub Heritage West Coast Heavy Tee',
        price: '$50 NZD',
        description: '240gsm combed cotton boxy cut tee with vintage water-based retro crest.',
        image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80',
        inStock: true,
        category: 'Tees',
        sizes: ['S', 'M', 'L', 'XL', '2XL'],
        colors: ['Vintage Bone', 'Washed Shadow', 'Forest Green'],
        badge: 'Classic'
      }
    ]
  },
  {
    id: 'port-waikato-holiday-park',
    townId: 'port-waikato',
    name: 'Port Waikato Holiday Park & Campground',
    category: 'stays_camping',
    categoryLabel: 'Stays & Camping',
    tagline: 'Classic Kiwi seaside camping, powered sites, family cabins & camp store by the estuary',
    description: 'Spread over lush sheltered grounds close to the river mouth and Sunset Beach. Perfect for family holidays, fishing weekends, motorhomes, and surfers.',
    longStory: `The Port Waikato Holiday Park provides the quintessential Kiwi campground experience. Sheltered among mature pohutukawa trees with easy access to both the tranquil Waikato River for swimming and whitebaiting, and Sunset Beach for world-class surfing. We offer fully equipped tourist flats, cozy budget cabins, powered campervan sites with clean modern amenities, camp kitchens, children's adventure playground, hot showers, and a friendly camp store stocking ice, bait, and cold drinks.`,
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1470246973918-29a93221c455?auto=format&fit=crop&w=900&q=80'
    ],
    address: '115 Maunsell Road, Port Waikato 2695',
    phone: '09 232 9857',
    email: 'info@portwaikatocamping.co.nz',
    website: 'https://portwaikatocampground.co.nz',
    hours: {
      'Camp Office (Summer)': '8:00 AM - 8:00 PM Daily',
      'Camp Office (Winter)': '8:30 AM - 6:00 PM Daily',
      'Check-in Time': 'From 2:00 PM',
      'Check-out Time': '10:00 AM'
    },
    isOpenNow: true,
    features: ['Powered RV Sites', 'Tent Sites', 'Self-Contained Cabins', 'Camp Kitchen & BBQ', 'Hot Showers & Laundry', 'Fish Cleaning Station', 'Boat Parking', 'Pet Friendly (By arrangement)'],
    badges: ['Campground Verified', 'Family Friendly', 'Direct River Access'],
    rating: 4.8,
    reviewCount: 142,
    featured: true,
    established: 'Serving campers since 1954',
    services: [
      {
        title: 'Powered Campervan & Caravan Sites',
        description: 'Level grass and all-weather hard-standing sites with water connections and 16A power points.',
        pricingInfo: 'From $45 / night (2 adults)'
      },
      {
        title: 'Unpowered Tent Camping Grounds',
        description: 'Shaded grass pitches under mature trees with easy walking distance to kitchens and bathrooms.',
        pricingInfo: 'From $25 / adult / night'
      },
      {
        title: 'Ensuite Family Tourist Cabins',
        description: 'Sleeps up to 5, includes private kitchenette, bathroom, linen, and private deck with outdoor picnic table.',
        pricingInfo: 'From $140 / night'
      },
      {
        title: 'Standard Bunkhouse & Budget Cabins',
        description: 'Comfortable double bed + bunk options with access to communal camp facilities.',
        pricingInfo: 'From $85 / night'
      }
    ]
  },
  {
    id: 'port-waikato-wharf-store-takeaways',
    townId: 'port-waikato',
    name: 'Wharf Store & Sunset Fish n Chips',
    category: 'food_drink',
    categoryLabel: 'Food & Takeaways',
    tagline: 'Crispy fresh snapper, loaded burgers, hot chips, ice creams & general groceries',
    description: 'The heartbeat of Port Waikato dining. Grab a fresh battered fish & chip pack wrapped in paper to eat down at the wharf or beach at sunset.',
    longStory: `Located right near the wharf reserve, the Wharf Store has been keeping locals and holidaymakers fed for generations. We take pride in sourcing fresh New Zealand fish, crisp golden chips, juicy Kiwi-style steak & egg burgers, and classic scooped ice cream cones. In addition to hot takeaways, we carry essential convenience groceries, milk, bread, firewood, and fishing tackle.`,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80'
    ],
    address: '67 Wharf Road, Port Waikato',
    phone: '09 232 9811',
    email: 'wharfstore@portwaikato.nz',
    hours: {
      'Monday - Thursday': '8:00 AM - 7:00 PM',
      'Friday - Saturday': '8:00 AM - 8:00 PM',
      'Sunday': '8:00 AM - 7:30 PM'
    },
    isOpenNow: true,
    features: ['Fresh Fish Daily', 'Gluten-Friendly Fryer Option', 'Bait & Ice', 'Outdoor Picnic Seating', 'Cold Drinks & Groceries'],
    badges: ['Famous Fish n Chips', 'Must Visit'],
    rating: 4.7,
    reviewCount: 119,
    featured: true,
    services: [
      { title: 'The Port Fishermans Pack', description: '2 fresh battered Tarakihi/Snapper, scoop of chips, 2 potato fritters, tartare sauce.', pricingInfo: '$18.50'
      },
      { title: 'Sunset Deluxe Burger', description: 'NZ Prime beef patty, smoked bacon, egg, beetroot, grilled cheese, onion relish on toasted bun.', pricingInfo: '$15.00' },
      { title: 'Whitebait Fritter Sandwich (Seasonal)', description: 'Freshly caught local Waikato river whitebait fritter served on buttered fresh bread with lemon wedge.', pricingInfo: '$16.50' },
      { title: 'Classic Tip Top Double Scoop Cones', description: 'Hokey Pokey, Goody Goody Gum Drops, Cookies & Cream, Mint Choc.', pricingInfo: '$6.00' }
    ]
  },
  {
    id: 'sunset-beach-cafe',
    townId: 'port-waikato',
    name: 'Sunset Beach Cafe & Espresso',
    category: 'food_drink',
    categoryLabel: 'Food & Drink',
    tagline: 'Artisan flat whites, house-baked pies, sourdough toasties & smoothie bowls',
    description: 'Friendly beachside cafe serving supreme espresso, fresh baking, daily toasties, and chilled drinks with sun-drenched deck seating.',
    longStory: `Steps away from the sand dunes, Sunset Beach Cafe is the prime morning meeting point. Whether you need a hot flat white after a dawn surf session or a hearty steak & pepper pie, our kitchen serves wholesome, scratch-made food with a focus on fresh regional ingredients and friendly community smiles.`,
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80'
    ],
    address: '2 Ocean View Road, Port Waikato',
    phone: '09 232 9904',
    email: 'hello@sunsetcafeportwaikato.co.nz',
    hours: {
      'Wednesday - Sunday': '7:30 AM - 3:30 PM',
      'Monday - Tuesday': 'Closed'
    },
    isOpenNow: true,
    features: ['Specialty Coffee', 'Gluten-Free & Vegan Options', 'Dog Friendly Deck', 'Free Guest WiFi', 'Takeaway Window'],
    badges: ['Best Coffee in Town', 'Ocean Deck'],
    rating: 4.8,
    reviewCount: 94
  },
  {
    id: 'sunset-pottery-art-gallery',
    townId: 'port-waikato',
    name: 'Sunset Coast Gallery & Pottery Studio',
    category: 'art_gallery',
    categoryLabel: 'Art & Gallery',
    tagline: 'Handmade local ceramics, west coast landscape photography, driftwood carvings & jewelry',
    description: 'Community gallery showcasing the vibrant creative talent of Port Waikato and lower Waikato river artists. Clay workshops, original prints, and one-of-a-kind gifts.',
    longStory: `The wild, dramatic landscapes of Port Waikato have long inspired painters, potters, sculptors, and photographers. Sunset Coast Gallery features rotating exhibitions of resident artists, stoneware glazed with local iron sand from the beach, pounamu carvings, and fine art prints capturing the moods of the river bar and sea cliffs.`,
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80'
    ],
    address: '88 Maraetai Bay Road, Port Waikato',
    phone: '027 412 8830',
    email: 'art@sunsetcoastgallery.co.nz',
    hours: {
      'Friday - Sunday': '10:00 AM - 4:00 PM',
      'Monday - Thursday': 'By Appointment or Workshop Booking'
    },
    isOpenNow: true,
    features: ['Original Artwork', 'Clay Workshops', 'Local Black Sand Glazes', 'Gift Wrapping', 'Worldwide Shipping'],
    badges: ['Artist Run', 'Local Crafts'],
    rating: 4.9,
    reviewCount: 43
  },
  {
    id: 'port-waikato-electrical-trades',
    townId: 'port-waikato',
    name: 'Waikato Bar Electrical & Solar',
    category: 'trades_services',
    categoryLabel: 'Trades & Services',
    tagline: 'Registered Master Electrician servicing baches, off-grid solar, pumps, heat pumps & rewires',
    description: 'Trusted local trade service based right in Port Waikato. Fast response for bach electrical emergencies, coastal corrosion maintenance, and solar battery systems.',
    longStory: `Salt air and west coast wind can be tough on electrical fittings, switchboards, and water pump systems. Waikato Bar Electrical provides prompt, professional electrical and solar solutions for permanent homes, holiday baches, and rural lifestyle blocks across Port Waikato, Klondyke, and Onewhero.`,
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80'
    ],
    address: 'Port Waikato & surrounding district (Mobile service)',
    phone: '021 554 928',
    email: 'service@waikatobarelectrical.co.nz',
    hours: {
      'Monday - Friday': '7:00 AM - 5:30 PM',
      'Weekend Emergency': '24/7 Callout Available'
    },
    isOpenNow: true,
    features: ['Master Electrician Certified', 'Off-Grid Solar Specialist', 'Water Pump Repairs', 'Emergency Callouts', 'Free Local Quotes'],
    badges: ['Certified Master Electrician', 'Local Tradesman'],
    rating: 5.0,
    reviewCount: 31,
    services: [
      { title: 'Bach Check & Coastal Rewiring', description: 'Full inspection of marine-corrosion affected wiring, RCD safety switches, and outdoor power points.', pricingInfo: 'Free Quotes' },
      { title: 'Off-Grid & Hybrid Solar Systems', description: 'Design and installation of rooftop solar panels, lithium battery banks, and backup generators.', pricingInfo: 'Custom Assessment' },
      { title: 'Water Tank & Bore Pump Automation', description: 'Pressure pump replacement, rainwater filtration systems, and float switch repairs.', pricingInfo: 'Standard Rates' },
      { title: 'Heat Pump & Air Conditioning', description: 'Supply and installation of high-efficiency coastal-treated heat pumps.', pricingInfo: 'From $1,850 installed' }
    ]
  },
  {
    id: 'sunset-surf-academy-hire',
    townId: 'port-waikato',
    name: 'Sunset Surf School & Board Hire',
    category: 'surf_outdoors',
    categoryLabel: 'Surf & Outdoors',
    tagline: 'Beginner to advanced surf coaching, foamie and performance board hire, wetsuits & guided surf trips',
    description: 'Learn to surf safely on the black sand waves of Sunset Beach with ISA-certified instructors. Group lessons, private clinics, and daily gear rentals.',
    longStory: `Sunset Beach is renowned for its consistent swells and peeling beach breaks. Our certified local surf coaches teach ocean safety, rip current awareness, pop-up technique, and wave selection in a supportive, fun environment for kids and adults alike. We also supply modern soft-top surfboards, bodyboards, and warm 4/3mm wetsuits for hire.`,
    image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1455729552865-3658a5d39692?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&w=900&q=80'
    ],
    address: 'Sunset Beach Carpark Base, Port Waikato',
    phone: '027 890 3341',
    email: 'surf@sunsetsurfacademy.nz',
    hours: {
      'Saturday - Sunday': '8:00 AM - 6:00 PM (Summer Daily)',
      'Monday - Friday': 'Bookings by Tide Time'
    },
    isOpenNow: true,
    features: ['ISA Certified Coaches', 'All Equipment Included', 'Kids Grommet Clubs', 'Wetsuit & Board Hire', 'Safety First Surf Lifesaving Certified'],
    badges: ['Top Rated Surf School', 'Gear Hire'],
    rating: 4.9,
    reviewCount: 88,
    services: [
      { title: '2-Hour Group Surf Lesson', description: 'Includes board and wetsuit hire, ocean safety briefing, beach coaching, and in-water instruction.', pricingInfo: '$75 per person' },
      { title: '1-on-1 Private Surf Coaching', description: 'Tailored coaching for wave catching, bottom turns, trimming down the line, and video analysis.', pricingInfo: '$140 / 90 mins' },
      { title: 'Daily Surfboard & Wetsuit Hire', description: 'Premium Softlite foam boards or fiberglass funboards + 4/3mm sealed wetsuit for full day.', pricingInfo: '$40 / day' }
    ]
  },
  {
    id: 'port-waikato-surf-lifesaving-club',
    townId: 'port-waikato',
    name: 'Sunset Beach Surf Life Saving Club',
    category: 'community_safety',
    categoryLabel: 'Community & Safety',
    tagline: 'Volunteer lifeguards protecting Sunset Beach since 1958 • Community hall & junior surf program',
    description: 'Vital community institution patrolling the rugged west coast beach on weekends and peak summer holidays. Venue hire for community gatherings and junior surf development.',
    longStory: `Sunset Beach is one of New Zealand's most challenging and beautiful beaches. Our volunteer lifeguards patrol between the flags, operate Inflatable Rescue Boats (IRBs), and provide vital beach safety education. The clubrooms overlooking the beach also host community fundraisers, yoga classes, and private functions.`,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80'
    ],
    address: 'Sunset Beach Esplanade, Port Waikato',
    phone: '09 232 9833 (Emergency 111)',
    email: 'sunsetbeachslsc@gmail.com',
    hours: {
      'Patrol Season': 'Labour Weekend to Easter (Weekends & Public Holidays 11 AM - 5 PM)',
      'Clubhouse Events': 'See Noticeboard'
    },
    isOpenNow: true,
    features: ['Volunteer Patrols', 'Junior Nippers Surf Program', 'First Aid Station & AED Defibrillator', 'Community Hall Hire', 'Beach Safety Flags'],
    badges: ['Community Pillar', 'Volunteer Service'],
    rating: 5.0,
    reviewCount: 52
  },
  {
    id: 'port-waikato-building-carpentry',
    townId: 'port-waikato',
    name: 'West Coast Coastal Builders & Decks',
    category: 'trades_services',
    categoryLabel: 'Trades & Services',
    tagline: 'Licensed Building Practitioners specializing in bach renovations, timber decks, pergolas & retaining',
    description: 'Local Port Waikato builders with 20+ years expertise in heavy-duty coastal timber construction, pole foundations, and salt-durable home improvements.',
    longStory: `Building on the sand and slopes of Port Waikato requires specialised knowledge of wind zones, corrosion-resistant stainless steel fastenings, and local ground conditions. We handle everything from replacing rotten decking timber to building custom beach houses and garage conversions.`,
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80'
    ],
    address: 'Port Waikato, Onewhero & Lower River Region',
    phone: '022 194 8839',
    email: 'build@westcoastbuilders.nz',
    hours: {
      'Monday - Friday': '7:00 AM - 5:00 PM',
      'Saturday': 'By Appointment (Site visits)'
    },
    isOpenNow: true,
    features: ['LBP Licensed Building Practitioner', 'Marine-Grade Fixings', 'Decking & Pergolas', 'Retaining Walls', 'Council Consents Managed'],
    badges: ['Licensed LBP', '20+ Yrs Experience'],
    rating: 4.9,
    reviewCount: 27,
    services: [
      { title: 'Hardwood & Kwila Coastal Decks', description: 'Custom-built decks with stainless screw fixings and glass balustrades to maximize your ocean views.', pricingInfo: 'Free Quote' },
      { title: 'Bach Additions & Sleepouts', description: 'Extra bedroom pods and garage conversions for visiting family and summer guests.', pricingInfo: 'Consultation Required' },
      { title: 'Weatherboard Repairs & Window Replacements', description: 'Replacing wind-damaged cladding and installing double-glazed coastal joinery.', pricingInfo: 'Standard Rates' }
    ]
  },
  {
    id: 'waikato-river-charters-fishing',
    townId: 'port-waikato',
    name: 'Waikato River & Estuary Fishing Charters',
    category: 'surf_outdoors',
    categoryLabel: 'Surf & Outdoors',
    tagline: 'Guided river mouth snapper, kahawai, flounder netting & seasonal whitebaiting tours',
    description: 'Experience authentic fishing with seasoned local skippers who know every sandbar, eddy, and hole in the Waikato River mouth.',
    longStory: `The Waikato River mouth is one of the most productive fisheries in the North Island. Target hard-fighting river kahawai, trevally, trophy west coast snapper out over the bar, or learn the art of traditional flounder drag-netting. All safety gear, quality rods, reels, and bait provided on our survey-certified aluminum vessel.`,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=900&q=80'
    ],
    address: 'Wharf Ramp Departure, Port Waikato',
    phone: '027 334 1902',
    email: 'charters@waikatoriverfishing.nz',
    hours: {
      'Tide Dependent Charters': 'Daily departures (Weather & Bar permitting)'
    },
    isOpenNow: true,
    features: ['Surveyed Vessel', 'Top Shimano Tackle Provided', 'Fish Kept on Ice & Filleted', 'Beginners Welcome', 'Bar Crossing Expertise'],
    badges: ['Experienced Skipper', 'Top Catch Rate'],
    rating: 5.0,
    reviewCount: 47
  }
];

export const CATEGORIES_CONFIG: Array<{ id: BusinessCategory; label: string; icon: string; count?: number }> = [
  { id: 'all', label: 'All Listings', icon: 'LayoutGrid' },
  { id: 'merch_apparel', label: 'Pee Dub Merch & Apparel', icon: 'Shirt' },
  { id: 'stays_camping', label: 'Campground & Stays', icon: 'Tent' },
  { id: 'food_drink', label: 'Food & Cafes', icon: 'Utensils' },
  { id: 'trades_services', label: 'Trades & Services', icon: 'Wrench' },
  { id: 'surf_outdoors', label: 'Surf & Outdoors', icon: 'Compass' },
  { id: 'art_gallery', label: 'Art & Pottery', icon: 'Palette' },
  { id: 'community_safety', label: 'Community & Safety', icon: 'ShieldCheck' }
];

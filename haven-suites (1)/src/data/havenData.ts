export interface Apartment {
  id: string;
  name: string;
  categoryValue: string;
  bedroomsLabel: string;
  bedroomsCount: number;
  maxGuests: number;
  areaSqm: number;
  shortDescription: string;
  fullDescription: string;
  sampleNightlyPriceNaira: number;
  primaryImage: string;
  primaryImageAlt: string;
  galleryImages: {
    src: string;
    alt: string;
    caption: string;
  }[];
  features: string[];
  allAmenities: string[];
}

export interface ExperienceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  note?: string;
  iconName: 'Sun' | 'Armchair' | 'ShieldCheck' | 'Coffee' | 'Tv' | 'HeartHandshake';
}

export interface AmenityItem {
  id: string;
  label: string;
  description: string;
  iconName:
    | 'Zap'
    | 'Wifi'
    | 'Wind'
    | 'Tv'
    | 'UtensilsCrossed'
    | 'Sparkles'
    | 'Car'
    | 'ShieldCheck'
    | 'Shirt'
    | 'Trees';
  managementConfirmedNote?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Living & Lounge' | 'Suites & Dining' | 'Spaces & Details';
  subtitle: string;
  kind: 'photo' | 'architectural-courtyard' | 'architectural-materials';
  src?: string;
  alt: string;
  aspectClass: string;
}

export interface TestimonialItem {
  id: string;
  guestName: string;
  initials: string;
  stayContext: string;
  rating: number;
  quote: string;
}

export const SITE_IMAGES = {
  heroLiving: '/src/assets/images/haven_hero_living_1796042727424.jpg',
  studioBedroom: '/src/assets/images/haven_studio_bedroom_1796042727113.jpg',
  oneBedroomLounge: '/src/assets/images/haven_one_bedroom_lounge_1796042728027.jpg',
  twoBedroomDining: '/src/assets/images/haven_two_bedroom_dining_1796042729106.jpg',
  premiumTerrace: '/src/assets/images/haven_premium_terrace_1796042730108.jpg',
  kitchenSpaDetail: '/src/assets/images/haven_kitchen_spa_detail_1796042729626.jpg',
} as const;

export const CONTACT_PLACEHOLDERS = {
  brandName: 'Haven Suites',
  tagline: 'Your Private Escape. Your Place of Comfort.',
  cityRegion: 'Port Harcourt, Rivers State, Nigeria',
  addressPlaceholder: 'Port Harcourt, Rivers State (Exact street address provided upon enquiry)',
  landmarksPlaceholder: 'Accessible from major business & residential districts (Confirmed upon enquiry)',
  phoneDisplay: '+234 (0) 800 000 0000',
  phoneHref: 'tel:+2348000000000',
  whatsappDigits: '2348000000000',
  emailPlaceholder: 'enquiries@havensuites-placeholder.ng',
} as const;

export const APARTMENTS: Apartment[] = [
  {
    id: 'studio-apartment',
    name: 'Studio Apartment',
    categoryValue: 'Studio Apartment',
    bedroomsLabel: 'Studio Layout',
    bedroomsCount: 0,
    maxGuests: 2,
    areaSqm: 42,
    shortDescription:
      'A thoughtfully furnished private space designed for solo travellers and guests seeking a comfortable short stay.',
    fullDescription:
      'Crafted for peaceful solo retreats or executive visits in Port Harcourt, the Studio Apartment pairs restful bedroom comfort with warm natural timber finishes, soft daylight drapery, and a practical kitchenette nook for effortless independent living.',
    sampleNightlyPriceNaira: 75000,
    primaryImage: SITE_IMAGES.studioBedroom,
    primaryImageAlt:
      'Haven Suites Studio Apartment featuring a plush king-size bed, warm oak headboard, brass pendant lighting, smart TV and compact kitchenette.',
    galleryImages: [
      {
        src: SITE_IMAGES.studioBedroom,
        alt: 'Studio Apartment sleeping quarters with crisp ivory linens and natural light',
        caption: 'Sleeping Quarters & Kitchenette Nook',
      },
      {
        src: SITE_IMAGES.kitchenSpaDetail,
        alt: 'Travertine marble counter and serene ensuite bathroom detail',
        caption: 'Kitchenette & Ensuite Bathroom Finish',
      },
    ],
    features: [
      'Comfortable bed',
      'Private bathroom',
      'Smart television',
      'Kitchenette',
      'Air conditioning',
      'Wi-Fi',
    ],
    allAmenities: [
      'Plush king-size bed with crisp cotton linens',
      'Private ensuite bathroom with walk-in shower',
      'Smart television with streaming readiness',
      'Compact kitchenette with microwave & kettle',
      'Split-unit air conditioning',
      'High-speed wireless internet access',
      'Dedicated bedside reading lighting',
      'In-suite wardrobe storage',
    ],
  },
  {
    id: 'one-bedroom-suite',
    name: 'One-Bedroom Suite',
    categoryValue: 'One-Bedroom Suite',
    bedroomsLabel: '1 Bedroom',
    bedroomsCount: 1,
    maxGuests: 2,
    areaSqm: 68,
    shortDescription:
      'A spacious and elegant apartment offering the perfect balance of privacy, comfort and convenience.',
    fullDescription:
      'Separated by warm architectural timber slats, the One-Bedroom Suite provides an inviting living room for quiet reading or remote work alongside a serene private bedroom, full kitchen facilities, and tranquil ambient cove lighting.',
    sampleNightlyPriceNaira: 110000,
    primaryImage: SITE_IMAGES.oneBedroomLounge,
    primaryImageAlt:
      'Haven Suites One-Bedroom Suite showing cream boucle armchair, warm oak coffee table, West African framed art and timber partition to bedroom.',
    galleryImages: [
      {
        src: SITE_IMAGES.oneBedroomLounge,
        alt: 'One-Bedroom Suite lounge and partitioned sleeping suite',
        caption: 'Private Lounge & Partitioned Bedroom',
      },
      {
        src: SITE_IMAGES.kitchenSpaDetail,
        alt: 'Fluted oak cabinetry and travertine marble kitchen counter',
        caption: 'Fully Equipped Kitchen & Bath Detail',
      },
    ],
    features: [
      'Separate bedroom',
      'Living room',
      'Fully equipped kitchen',
      'Private bathroom',
      'Smart television',
      'Air conditioning',
    ],
    allAmenities: [
      'Private separate bedroom with blackout drapery',
      'Furnished living room with lounge seating',
      'Fully equipped kitchen with cookware & appliances',
      'Private ensuite bathroom with fresh towels',
      'Smart television in lounge area',
      'Multi-zone air conditioning',
      'High-speed Wi-Fi connectivity',
      'Dining & laptop-friendly workspace corner',
    ],
  },
  {
    id: 'two-bedroom-apartment',
    name: 'Two-Bedroom Apartment',
    categoryValue: 'Two-Bedroom Apartment',
    bedroomsLabel: '2 Bedrooms',
    bedroomsCount: 2,
    maxGuests: 4,
    areaSqm: 105,
    shortDescription:
      'A spacious accommodation option ideal for families, friends and guests who appreciate extra room.',
    fullDescription:
      'Designed around an airy open-plan dining and living room bathed in natural garden light, the Two-Bedroom Apartment welcomes families, small groups, and extended-stay guests with two private bedrooms, multiple bathrooms, and generous gathering space.',
    sampleNightlyPriceNaira: 165000,
    primaryImage: SITE_IMAGES.twoBedroomDining,
    primaryImageAlt:
      'Haven Suites Two-Bedroom Apartment dining and kitchen area with solid walnut table, cream upholstered chairs, alabaster lighting and tropical window view.',
    galleryImages: [
      {
        src: SITE_IMAGES.twoBedroomDining,
        alt: 'Two-Bedroom Apartment open-plan dining area and kitchen island',
        caption: 'Six-Seater Walnut Dining & Open Kitchen',
      },
      {
        src: SITE_IMAGES.heroLiving,
        alt: 'Spacious contemporary living area with linen sofa and travertine table',
        caption: 'Spacious Living Area Aesthetic',
      },
    ],
    features: [
      'Two bedrooms',
      'Spacious living room',
      'Dining area',
      'Fully equipped kitchen',
      'Multiple bathrooms',
      'Smart television',
    ],
    allAmenities: [
      'Two generously proportioned private bedrooms',
      'Spacious living room with L-shaped seating',
      'Dedicated six-seater dining area',
      'Full modern kitchen with island counter',
      'Multiple private & guest bathrooms',
      'Smart television & entertainment setup',
      'Air conditioning throughout all rooms',
      'High-speed Wi-Fi access',
    ],
  },
  {
    id: 'premium-residence',
    name: 'Premium Residence',
    categoryValue: 'Premium Residence',
    bedroomsLabel: '2–3 Bedrooms',
    bedroomsCount: 3,
    maxGuests: 6,
    areaSqm: 145,
    shortDescription:
      'An elevated accommodation experience designed for guests who appreciate additional space, elegance and exclusivity.',
    fullDescription:
      'Our flagship residence pairs expansive sunlit interiors, warm cognac leather and natural linen upholstery, sculpted bronze accents, and a private shaded balcony terrace overlooking serene Port Harcourt greenery for an unhurried sanctuary experience.',
    sampleNightlyPriceNaira: 235000,
    primaryImage: SITE_IMAGES.premiumTerrace,
    primaryImageAlt:
      'Haven Suites Premium Residence lounge opening onto a shaded private timber terrace with outdoor loungers, tropical palms and golden sunset light.',
    galleryImages: [
      {
        src: SITE_IMAGES.premiumTerrace,
        alt: 'Premium Residence lounge and private sunset terrace with tropical plants',
        caption: 'Expansive Lounge & Private Terrace',
      },
      {
        src: SITE_IMAGES.kitchenSpaDetail,
        alt: 'Fluted oak kitchen and travertine spa vanity detail',
        caption: 'Bespoke Kitchen & Spa-Style Finishes',
      },
    ],
    features: [
      'Spacious interiors',
      'Premium furnishings',
      'Elegant bedroom arrangement',
      'Modern kitchen',
      'Comfortable lounge',
      'Entertainment facilities',
    ],
    allAmenities: [
      'Expansive open-plan living & entertainment lounge',
      'Curated premium leather, linen & stone furnishings',
      'Elevated bedroom arrangement for maximum privacy',
      'Modern chef-ready kitchen with stone counters',
      'Shaded private balcony / relaxation terrace',
      'Large-format smart television & media readiness',
      'Full climate control & high-speed Wi-Fi',
      'Priority concierge & hospitality support',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'peaceful-living',
    index: '01',
    title: 'Peaceful Living',
    description:
      'A calm, softly lit environment designed so guests can step away from city pace, rest deeply, and recharge.',
    iconName: 'Sun',
  },
  {
    id: 'modern-comfort',
    index: '02',
    title: 'Modern Comfort',
    description:
      'Thoughtfully proportioned rooms with breathable natural fabrics, supportive bedding, and intuitive modern conveniences.',
    iconName: 'Armchair',
  },
  {
    id: 'privacy-security',
    index: '03',
    title: 'Privacy and Security',
    description:
      'Discreet residential architecture and controlled compound access designed to help every guest feel comfortable and secure.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'convenient-living',
    index: '04',
    title: 'Convenient Living',
    description:
      'Practical kitchenettes, full kitchens, and attentive stay support that make both brief visits and extended stays effortless.',
    iconName: 'Coffee',
  },
  {
    id: 'entertainment',
    index: '05',
    title: 'Entertainment',
    description:
      'Smart television readiness and comfortable lounge seating crafted for quiet evenings and unhurried downtime.',
    iconName: 'Tv',
  },
  {
    id: 'warm-hospitality',
    index: '06',
    title: 'Warm Hospitality',
    description:
      'Attentive, respectful Nigerian hospitality from arrival enquiry to departure, tailored to make you feel genuinely at home.',
    note: 'Specific property services and facility inclusions are confirmed with management upon booking enquiry.',
    iconName: 'HeartHandshake',
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    id: 'electricity',
    label: '24-Hour Electricity',
    description: 'Reliable continuous power infrastructure for uninterrupted comfort.',
    iconName: 'Zap',
  },
  {
    id: 'wifi',
    label: 'High-Speed Wi-Fi',
    description: 'Dependable wireless connectivity suited for work and streaming.',
    iconName: 'Wifi',
  },
  {
    id: 'ac',
    label: 'Air Conditioning',
    description: 'Quiet climate control across living spaces and bedrooms.',
    iconName: 'Wind',
  },
  {
    id: 'smart-tv',
    label: 'Smart Television',
    description: 'High-definition screens ready for your preferred entertainment.',
    iconName: 'Tv',
  },
  {
    id: 'kitchen',
    label: 'Fully Equipped Kitchen',
    description: 'Modern appliances and preparation surfaces for home-style dining.',
    iconName: 'UtensilsCrossed',
  },
  {
    id: 'housekeeping',
    label: 'Housekeeping',
    description: 'Scheduled cleaning and fresh linen care for effortless stays.',
    iconName: 'Sparkles',
  },
  {
    id: 'parking',
    label: 'Secure Parking',
    description: 'Dedicated on-site vehicle parking within the residence compound.',
    iconName: 'Car',
  },
  {
    id: 'security',
    label: '24-Hour Security',
    description: 'Round-the-clock perimeter access control for peace of mind.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'laundry',
    label: 'Laundry Facilities',
    description: 'Convenient garment care options for short and extended visits.',
    iconName: 'Shirt',
  },
  {
    id: 'outdoor-relaxation',
    label: 'Outdoor Relaxation Area',
    description: 'Shaded terrace and landscaped greenery, subject to suite & availability.',
    iconName: 'Trees',
    managementConfirmedNote: 'Availability confirmed by management',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-living',
    title: 'Main Living Lounge',
    category: 'Living & Lounge',
    subtitle: 'Travertine, walnut panelling & natural daylight',
    kind: 'photo',
    src: SITE_IMAGES.heroLiving,
    alt: 'Spacious contemporary Nigerian living room with neutral linen sectional, travertine coffee table and woven wall art',
    aspectClass: 'md:col-span-2 aspect-[16/10]',
  },
  {
    id: 'gal-bedroom',
    title: 'Studio King Bedroom',
    category: 'Suites & Dining',
    subtitle: 'Crisp cotton bedding & warm brass pendants',
    kind: 'photo',
    src: SITE_IMAGES.studioBedroom,
    alt: 'Sunlit luxury bedroom suite with king bed, upholstered headboard and warm brass pendant lights',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-lounge',
    title: 'One-Bedroom Sanctuary',
    category: 'Living & Lounge',
    subtitle: 'Timber slat partition & boucle reading chair',
    kind: 'photo',
    src: SITE_IMAGES.oneBedroomLounge,
    alt: 'One-Bedroom Suite featuring cream boucle armchair, framed West African textile art and timber partition',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-dining',
    title: 'Open-Plan Dining Area',
    category: 'Suites & Dining',
    subtitle: 'Walnut dining table & alabaster lighting',
    kind: 'photo',
    src: SITE_IMAGES.twoBedroomDining,
    alt: 'Walnut six-seater dining table beside modern stone kitchen island and tall tropical garden windows',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-terrace',
    title: 'Balcony & Relaxation Terrace',
    category: 'Spaces & Details',
    subtitle: 'Shaded outdoor loungers & tropical palms',
    kind: 'photo',
    src: SITE_IMAGES.premiumTerrace,
    alt: 'Private balcony terrace with outdoor rattan loungers, lush palms and golden sunset light',
    aspectClass: 'md:col-span-2 aspect-[16/10]',
  },
  {
    id: 'gal-kitchen-bath',
    title: 'Kitchen & Spa Ensuite',
    category: 'Spaces & Details',
    subtitle: 'Fluted oak cabinetry & honed travertine stone',
    kind: 'photo',
    src: SITE_IMAGES.kitchenSpaDetail,
    alt: 'Contemporary kitchen with fluted oak cabinetry, travertine counters, espresso tray and folded ensuite towels',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-outdoor-courtyard',
    title: 'Outdoor Environment Study',
    category: 'Spaces & Details',
    subtitle: 'Shaded Port Harcourt courtyard & botanical palms',
    kind: 'architectural-courtyard',
    alt: 'Curated architectural study of Haven Suites shaded outdoor courtyard and landscaped tropical garden',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-apartment-details',
    title: 'Interior Materiality & Craft',
    category: 'Living & Lounge',
    subtitle: 'Honed stone, walnut timber, linen & brushed bronze',
    kind: 'architectural-materials',
    alt: 'Curated architectural material study showcasing travertine stone, warm walnut, woven linen and brushed bronze details',
    aspectClass: 'aspect-[4/3]',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'reason-1',
    title: 'Comfortable Accommodation',
    description: 'Restful mattresses, generous layouts, and quiet rooms tailored for quality sleep.',
    iconName: 'BedDouble' as const,
  },
  {
    id: 'reason-2',
    title: 'Peaceful Atmosphere',
    description: 'A calm residential retreat intentionally insulated from unnecessary city noise.',
    iconName: 'Leaf' as const,
  },
  {
    id: 'reason-3',
    title: 'Thoughtfully Furnished Spaces',
    description: 'Natural textures, warm lighting, and practical surfaces chosen with care.',
    iconName: 'LampFloor' as const,
  },
  {
    id: 'reason-4',
    title: 'Privacy and Convenience',
    description: 'Independent apartment living with the ease of attentive hospitality support.',
    iconName: 'KeyRound' as const,
  },
  {
    id: 'reason-5',
    title: 'Flexible Accommodation Options',
    description: 'Studio, one-bedroom, two-bedroom, and premium spaces for solo or group stays.',
    iconName: 'LayoutGrid' as const,
  },
  {
    id: 'reason-6',
    title: 'Welcoming Hospitality',
    description: 'Warm, responsive communication from initial enquiry through departure.',
    iconName: 'Smile' as const,
  },
];

export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'demo-review-1',
    guestName: 'Adaeze O. (Sample Guest Profile)',
    initials: 'AO',
    stayContext: 'Demonstration Review · Extended Business Stay',
    rating: 5,
    quote:
      'Stepping into the One-Bedroom Suite felt calm and unhurried from the first evening. Having a separate lounge and full kitchen made a week of meetings in Port Harcourt feel genuinely restful.',
  },
  {
    id: 'demo-review-2',
    guestName: 'Chidi & Tolu M. (Sample Guest Profile)',
    initials: 'CM',
    stayContext: 'Demonstration Review · Weekend Family Visit',
    rating: 5,
    quote:
      'The Two-Bedroom Apartment gave everyone their own space while keeping us together around the dining table. Warm lighting, quiet surroundings, and thoughtful interior details throughout.',
  },
  {
    id: 'demo-review-3',
    guestName: 'Ibrahim K. (Sample Guest Profile)',
    initials: 'IK',
    stayContext: 'Demonstration Review · Solo Executive Retreat',
    rating: 5,
    quote:
      'I appreciated the privacy and quiet warmth of the Studio Apartment compared to a conventional hotel room. Every corner felt intentional, clean, and welcoming.',
  },
];

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);
}

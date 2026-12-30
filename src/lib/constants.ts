export const BRAND = {
  name: 'SHRI SANWARIYA SOLAR SOLUTION',
  shortName: 'Shri Sanwariya Solar',
  city: 'Indore',
  state: 'Madhya Pradesh',
  country: 'India',
  location: 'Indore, Madhya Pradesh, India',
  tagline: 'Powering a Greener Tomorrow with Solar Energy.',
};

export const IMAGES = {
  hero: '/src/assets/images/hero_indore_solar_1798633817860.jpg',
  residential: '/src/assets/images/service_residential_solar_1798633819629.jpg',
  commercial: '/src/assets/images/service_commercial_solar_1798633818999.jpg',
  industrial: '/src/assets/images/service_industrial_solar_1798633818950.jpg',
  ongrid: '/src/assets/images/service_ongrid_solar_1798633819215.jpg',
  team: '/src/assets/images/solar_engineers_team_1798633820240.jpg',
};

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  alt: string;
  propertyType: 'Home' | 'Shop' | 'Office' | 'Factory' | 'Other';
  highlights: string[];
  idealFor: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-solar',
    number: '01',
    title: 'Residential Solar Installation',
    shortDesc:
      'Power your home with rooftop solar solutions designed to help reduce electricity expenses.',
    fullDesc:
      'Our residential rooftop solar systems are tailored to your roof structure, sunlight exposure, and monthly electricity consumption. From initial load assessment to safe mounting and neat inverter wiring, every installation focuses on clean integration with your home.',
    image: IMAGES.residential,
    alt: 'Modern Indian home terrace with neatly installed rooftop solar panels',
    propertyType: 'Home',
    highlights: [
      'Site-specific rooftop layout and shading evaluation',
      'Weather-resistant mounting structures for flat or sloped roofs',
      'Neat cabling, earthing, and safety protection setup',
      'Guidance on grid connection and net metering paperwork',
    ],
    idealFor: 'Independent houses, duplexes, bungalows, and villas across Indore.',
  },
  {
    id: 'commercial-solar',
    number: '02',
    title: 'Commercial Solar Installation',
    shortDesc:
      'Smart solar energy solutions for shops, offices, commercial buildings, and businesses.',
    fullDesc:
      'Commercial properties typically experience peak electricity demand during sunlit daytime hours. A well-sized rooftop solar system helps offset daytime grid usage for offices, retail spaces, clinics, schools, and showrooms.',
    image: IMAGES.commercial,
    alt: 'Commercial office rooftop fitted with symmetrical rows of solar panels',
    propertyType: 'Office',
    highlights: [
      'Daytime load analysis aligned with business operating hours',
      'High-yield panel orientation for terrace and parapet layouts',
      'Grid-synchronized string inverters with clear monitoring access',
      'Structured maintenance schedules to keep systems clean and reliable',
    ],
    idealFor: 'Shops, offices, showrooms, clinics, warehouses, and commercial complexes.',
  },
  {
    id: 'industrial-solar',
    number: '03',
    title: 'Industrial Solar Installation',
    shortDesc:
      'Solar solutions for factories and industrial facilities with suitable system capacity.',
    fullDesc:
      'Large metal-shed rooftops offer valuable surface area for industrial power generation. We evaluate roof structure, sanctioned electrical load, and plant operating patterns to propose practical, scalable solar installations.',
    image: IMAGES.industrial,
    alt: 'Expansive industrial factory metal shed rooftop covered in solar panels',
    propertyType: 'Factory',
    highlights: [
      'Non-penetrating rail options suited for metal-sheet roofs',
      'Capacity planning matched to industrial load profiles',
      'Safety walkways, DC/AC protection boxes, and lightning arrestors',
      'Dedicated coordination through assessment, approval, and commissioning',
    ],
    idealFor: 'Manufacturing units, cold storages, workshops, and industrial facilities.',
  },
  {
    id: 'on-grid-solar',
    number: '04',
    title: 'On-Grid Solar System',
    shortDesc:
      'Grid-connected solar solutions for generating electricity through rooftop solar panels.',
    fullDesc:
      'An On-Grid solar system operates directly alongside your utility power connection. During sunny hours, panels power your premises directly, and surplus electricity can be exported back to the grid subject to applicable net metering norms and utility approvals.',
    image: IMAGES.ongrid,
    alt: 'On-grid rooftop solar panels paired with a wall-mounted grid-tie solar inverter',
    propertyType: 'Home',
    highlights: [
      'No bulky battery banks required for standard grid-tied operation',
      'Direct daytime energy usage with automatic grid synchronization',
      'Compact wall-mounted inverter footprint with clean conduit runs',
      'Straightforward periodic panel cleaning and system checks',
    ],
    idealFor: 'Properties with reliable grid electricity looking to reduce utility consumption.',
  },
];

export interface GalleryItem {
  id: string;
  category: 'Residential' | 'Commercial' | 'Industrial' | 'On-Grid' | 'Installation Process';
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-res-1',
    category: 'Residential',
    title: 'Contemporary Villa Rooftop Array',
    subtitle: 'Representative Residential Installation · Flat RCC Terrace',
    image: IMAGES.hero,
    alt: 'Contemporary Indian villa fitted with black monocrystalline rooftop solar panels at sunrise',
  },
  {
    id: 'gal-res-2',
    category: 'Residential',
    title: 'Independent Home Terrace Solar',
    subtitle: 'Representative Residential System · Elevated Mounting Structure',
    image: IMAGES.residential,
    alt: 'Modern Indian house terrace with angled dark solar panels',
  },
  {
    id: 'gal-com-1',
    category: 'Commercial',
    title: 'Office & Retail Rooftop System',
    subtitle: 'Representative Commercial Installation · High-Efficiency Layout',
    image: IMAGES.commercial,
    alt: 'Symmetrical commercial building rooftop solar installation',
  },
  {
    id: 'gal-ind-1',
    category: 'Industrial',
    title: 'Industrial Shed Solar Array',
    subtitle: 'Representative Industrial Installation · Metal Roof Racking',
    image: IMAGES.industrial,
    alt: 'Large factory metal shed roof covered with aligned photovoltaic panels',
  },
  {
    id: 'gal-ong-1',
    category: 'On-Grid',
    title: 'Grid-Tied Inverter & Panel Setup',
    subtitle: 'Representative On-Grid Configuration · Neat Wall Conduit',
    image: IMAGES.ongrid,
    alt: 'Close-up of on-grid solar panels and compact wall-mounted inverter',
  },
  {
    id: 'gal-ins-1',
    category: 'Installation Process',
    title: 'Site Inspection & Mounting Check',
    subtitle: 'Quality & Safety Review · Fastener and Alignment Verification',
    image: IMAGES.team,
    alt: 'Two solar engineers wearing safety helmets inspecting rooftop panel fasteners',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is a rooftop solar system?',
    answer:
      'A rooftop solar system uses photovoltaic (PV) panels mounted on your home, shop, office, or factory roof to convert sunlight into usable electricity. An inverter converts the generated DC electricity into standard AC power used by your lights, fans, appliances, and machinery.',
  },
  {
    question: 'How much solar capacity does my home need?',
    answer:
      'Suitable solar capacity depends on your average monthly electricity consumption (units), roof shade-free area, connected load, and future appliance additions. After reviewing your electricity bill and inspecting the roof, our team recommends an appropriately sized system.',
  },
  {
    question: 'Can I install solar panels for my shop or factory?',
    answer:
      'Yes. Commercial and industrial properties can benefit significantly from rooftop solar because electricity usage is often highest during sunny daytime hours. We assess your roof type (RCC terrace or metal shed), electrical connection, and daytime consumption pattern to design a practical proposal.',
  },
  {
    question: 'What is an On-Grid Solar System?',
    answer:
      'An On-Grid (grid-tied) solar system connects directly to your existing utility electricity line without requiring battery storage. It supplies solar power to your property during the day, and excess power can be exported back to the grid subject to local utility rules and net metering approvals.',
  },
  {
    question: 'How long does solar installation take?',
    answer:
      'Actual installation timelines depend on system size, roof type, structure fabrication, weather conditions, and utility documentation. Small residential rooftop installations typically complete physical mounting faster than large commercial or industrial plants. We share a realistic schedule during proposal approval.',
  },
  {
    question: 'Is government subsidy available?',
    answer:
      'Subsidy benefits for eligible residential rooftop solar installations may be available under applicable central or state government schemes. Eligibility, approved equipment criteria, documentation, and subsidy amounts depend entirely on current government rules and scheme conditions.',
  },
  {
    question: 'How can I get a solar installation quotation?',
    answer:
      'Share your electricity bill amount, property type, and location in Indore through our enquiry form or WhatsApp button. Our team will review your requirements, arrange a site assessment discussion, and prepare a tailored solar system proposal and quotation.',
  },
  {
    question: 'Does solar installation require maintenance?',
    answer:
      'Solar panels have no moving parts and generally require light, routine upkeep—primarily periodic cleaning of dust and leaves to help capture sunlight effectively, along with occasional visual inspection of cables, mounting bolts, and inverter readings.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Contact Us',
    description: 'Share your electricity bill and solar requirements through our form or WhatsApp.',
  },
  {
    step: '02',
    title: 'Site Assessment',
    description: 'Our team discusses your location, roof space, shading, and installation requirements.',
  },
  {
    step: '03',
    title: 'Solar Proposal',
    description: 'Receive a suitable solar system proposal, capacity recommendation, and quotation.',
  },
  {
    step: '04',
    title: 'Installation',
    description: 'Proceed with safe, structured installation after your approval and confirmation.',
  },
];

export interface SiteSettingsData {
  phoneNumber: string;
  whatsappNumber: string;
  email: string;
  officeAddress: string;
  workingHours: string;
  gaMeasurementId: string;
  searchConsoleToken: string;
}

export const EMPTY_SITE_SETTINGS: SiteSettingsData = {
  phoneNumber: '',
  whatsappNumber: '',
  email: '',
  officeAddress: '',
  workingHours: '',
  gaMeasurementId: '',
  searchConsoleToken: '',
};

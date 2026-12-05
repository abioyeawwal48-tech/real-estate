import heroEstate from '../assets/images/hero_wilowin_estate_1792233844732.jpg';
import waterfrontVilla from '../assets/images/property_waterfront_villa_1792233845344.jpg';
import luxuryPenthouse from '../assets/images/property_luxury_penthouse_1792233845946.jpg';
import aspenRetreat from '../assets/images/property_aspen_retreat_1792233846799.jpg';
import modernMansion from '../assets/images/property_modern_mansion_1792233846705.jpg';
import solsticePavilion from '../assets/images/development_solstice_pavilion_1792233889341.jpg';
import interiorLounge from '../assets/images/interior_architectural_lounge_1792233889119.jpg';
import forestSanctuary from '../assets/images/property_forest_sanctuary_1792236658176.jpg';
import { Property } from '../types/property';

export const WILOWIN_PROPERTIES: Property[] = [
  {
    id: 'wilowin-00',
    title: 'The Forest Pavilion at Big Sur',
    tagline: 'Secluded timber and stone modernist sanctuary immersed in ancient redwoods with fire pit terraces.',
    price: 19800000,
    formattedPrice: '$19,800,000',
    city: 'Big Sur',
    state: 'CA',
    neighborhood: 'Partington Ridge',
    address: '47200 Highway 1, Big Sur, CA 93920',
    bedrooms: 5,
    bathrooms: 6,
    sqft: 8900,
    lotSize: '5.2 Acres Private Redwood Forest',
    yearBuilt: 2024,
    propertyType: 'Modern Villa',
    status: 'For Sale',
    featuredImage: forestSanctuary,
    gallery: [forestSanctuary, heroEstate, interiorLounge, aspenRetreat],
    architect: 'Olson Kundig & Wilowin Atelier',
    description:
      'Immersed deeply within 5.2 acres of towering virgin redwoods and fern-carpeted coastal ridges, The Forest Pavilion harmonizes raw architectural honesty with peerless luxury. Built using reclaimed charred cedar, native river stone, and massive double-height structural glass pavilions, the residence features illuminated Japanese rain gardens, sunken fire table amphitheaters, radiant heated terrazzo floors, and a glass-enclosed forest yoga and wellness sanctuary.',
    keyHighlights: [
      'Private 5.2-acre mature redwood canyon sanctuary with complete seclusion',
      'Double-height timber and glass great room with suspended hearth',
      'Outdoor sunken slate fire table lounge with integrated landscape illumination',
      'Japanese moss garden with cantilevered cedar viewing boardwalks',
      'Integrated geothermal microgrid with dual Tesla commercial powerwalls',
      'Dedicated forest guest lodge and temperature-regulated wine pavilion'
    ],
    amenities: [
      'Private 5-Acre Redwood Grounds',
      'Sunken Forest Fire Hearth',
      'Cantilevered Cedar Boardwalks',
      'Wellness Pavilion & Cold Plunge',
      'Chef Kitchen & Wood-Fired Oven',
      'Geothermal Eco-Power Microgrid',
      'Wine & Tasting Vault',
      'Private Security Gate & Trailhead'
    ],
    hoaMonthly: 350,
    annualTax: 182000,
    coordinates: { lat: 36.2704, lng: -121.8081 },
    broker: {
      name: 'Julian Montgomery',
      title: 'Partner, Northern California & Coastal Estates',
      phone: '+1 (831) 624-9100',
      email: 'j.montgomery@wilowin.com'
    },
    floorPlans: [
      {
        level: 'Forest Canopy Level',
        area: '5,100 sq ft',
        rooms: ['Great Forest Salon', 'Chef Kitchen', 'Sunken Fire Lounge', 'Cedar Terrace'],
        description: 'Double-height glazing framing ancient redwoods with seamless indoor-outdoor boardwalk transitions.'
      },
      {
        level: 'Upper Treehouse Suites',
        area: '3,800 sq ft',
        rooms: ['Primary Redwood Suite', 'Stone Soaking Bath', '3 En-Suite Bedrooms', 'Library'],
        description: 'Private cantilevered sleeping suites floating amidst the tree canopy.'
      }
    ],
    virtualTourRooms: [
      {
        id: 'room-1',
        name: 'Forest Fire Hearth & Deck',
        image: forestSanctuary,
        description: 'Sunken evening fire table and illuminated cedar boardwalk amidst misty redwoods.'
      },
      {
        id: 'room-2',
        name: 'Calacatta & Bronze Salon',
        image: interiorLounge,
        description: 'Warm book-matched marble fireplace and interior tasting salon.'
      }
    ]
  },
  {
    id: 'wilowin-01',
    title: 'The Solstice Pavilion at Point Dume',
    tagline: 'Cantilevered architectural glass residence with horizon infinity pool and private coastal access.',
    price: 18450000,
    formattedPrice: '$18,450,000',
    city: 'Malibu',
    state: 'CA',
    neighborhood: 'Point Dume Bluff',
    address: '29148 Cliffside Drive, Malibu, CA 90265',
    bedrooms: 6,
    bathrooms: 8,
    sqft: 9850,
    lotSize: '1.4 Acres',
    yearBuilt: 2024,
    propertyType: 'Waterfront',
    status: 'For Sale',
    featuredImage: waterfrontVilla,
    gallery: [waterfrontVilla, heroEstate, interiorLounge, solsticePavilion],
    architect: 'Kappe & Olson Architectural Atelier',
    description:
      'Perched on the pristine coastal cliffs of Point Dume, The Solstice Pavilion represents the pinnacle of contemporary California modernist architecture. Engineered with board-formed concrete, warm brushed cedar, and Fleetwood motorized glass walls that vanish into the perimeter structure, the residence establishes an unbroken dialogue between interior salons and the Pacific Ocean. Features an 85-foot cantilevered infinity lap pool, Italian travertine terraces, and an expansive primary suite with sunrise ocean terraces.',
    keyHighlights: [
      'Vanishing motorized floor-to-ceiling glass systems',
      '85-foot zero-edge heated infinity pool & spa',
      'Calacatta marble kitchen with Gaggenau & Sub-Zero suites',
      'Temperature-controlled 800-bottle glass wine salon',
      'Private gated motor court with parking for 8 vehicles',
      'Integrated Crestron smart home automation and solar microgrid'
    ],
    amenities: [
      'Oceanfront Horizon Pool',
      'Wellness Spa & Sauna',
      'Subterranean Wine Cellar',
      'Private Motor Court',
      'Media Screening Room',
      'Chef Kitchen & Butler Pantry',
      'Smart Home Automation',
      'Direct Private Beach Trail'
    ],
    hoaMonthly: 1250,
    annualTax: 168000,
    coordinates: { lat: 34.0019, lng: -118.8066 },
    broker: {
      name: 'Victoria Sutherland',
      title: 'Managing Director, Coastal California',
      phone: '+1 (310) 928-1120',
      email: 'v.sutherland@wilowin.com'
    },
    floorPlans: [
      {
        level: 'Main Level',
        area: '5,200 sq ft',
        rooms: ['Great Salon', 'Formal Dining', 'Chef Kitchen', 'Wine Lounge', 'Infinity Pool Terrace'],
        description: 'Open concept gallery living with 14-foot cedar ceilings transitioning directly to travertine poolside terraces.'
      },
      {
        level: 'Upper Retreat',
        area: '3,450 sq ft',
        rooms: ['Primary Ocean Suite', 'Dual Bathrooms', 'Private Sun Deck', '3 En-Suite Bedrooms'],
        description: 'Cantilevered private floor floating above the coastline with panoramic Pacific vistas.'
      },
      {
        level: 'Subterranean Gallery',
        area: '1,200 sq ft',
        rooms: ['8-Car Motor Showroom', 'Cinema Room', 'Wellness Sauna & Gym'],
        description: 'Climate-controlled architectural gallery with integrated acoustic dampening.'
      }
    ],
    virtualTourRooms: [
      {
        id: 'room-1',
        name: 'Horizon Pool Terrace',
        image: waterfrontVilla,
        description: 'Zero-edge heated travertine pool overlooking the Point Dume marine reserve.'
      },
      {
        id: 'room-2',
        name: 'Great Living Salon & Hearth',
        image: heroEstate,
        description: 'Double-sided floating concrete hearth with floor-to-ceiling glass facades.'
      },
      {
        id: 'room-3',
        name: 'Calacatta Marble Wine Lounge',
        image: interiorLounge,
        description: 'Custom temperature-monitored Italian marble tasting salon.'
      }
    ]
  },
  {
    id: 'wilowin-02',
    title: 'The Tribeca Sky Residence',
    tagline: 'Duplex sky penthouse with 24-foot soaring ceilings and 360-degree panoramic city views.',
    price: 24750000,
    formattedPrice: '$24,750,000',
    city: 'New York',
    state: 'NY',
    neighborhood: 'Tribeca Historic District',
    address: '56 Leonard Street, Penthouse 52, New York, NY 10013',
    bedrooms: 5,
    bathrooms: 6,
    sqft: 7640,
    lotSize: 'Duplex Penthouse + 1,800 sq ft Terrace',
    yearBuilt: 2023,
    propertyType: 'Penthouse',
    status: 'For Sale',
    featuredImage: luxuryPenthouse,
    gallery: [luxuryPenthouse, interiorLounge, heroEstate, waterfrontVilla],
    architect: 'Herzog & de Meuron Architects',
    description:
      'A true architectural landmark floating 50 stories above historic Tribeca. This trophy duplex penthouse combines brutalist structural expression with peerless interior craftsmanship. Double-height great rooms with monolithic Nero Marquina fireplaces open directly onto a 1,800 square foot wrap-around loggia capturing unobstructed views from the Financial District to Midtown. Private key-lock elevators open directly into an illuminated gallery foyer.',
    keyHighlights: [
      'Double-height 24-foot ceiling gallery great room',
      'Custom architectural floating staircase in steel and cast terrazzo',
      'Private landscaped wrap-around loggia with outdoor dining',
      'Primary retreat with dual spa bathrooms & Poliform dressing rooms',
      '24/7 white-glove doorman, concierge, and private valet parking'
    ],
    amenities: [
      '360° Skyline Views',
      'Private Keyed Elevator',
      'Wrap-around Terrace',
      'Indoor Lap Pool & Spa',
      'Fitness & Pilates Studio',
      '24/7 Concierge & Valet',
      'Private Wine Vault',
      'Children Play Pavilion'
    ],
    hoaMonthly: 6400,
    annualTax: 215000,
    coordinates: { lat: 40.7181, lng: -74.0089 },
    broker: {
      name: 'Alexander Sterling',
      title: 'Partner, New York & International',
      phone: '+1 (212) 840-7700',
      email: 'a.sterling@wilowin.com'
    },
    floorPlans: [
      {
        level: 'Lower Penthouse 52',
        area: '4,400 sq ft',
        rooms: ['Double-Height Great Room', 'Formal Dining', 'Arclinea Kitchen', 'Library', 'Terrace'],
        description: '24-foot glass perimeter with direct access to the wrap-around outdoor loggia.'
      },
      {
        level: 'Upper Penthouse 53',
        area: '3,240 sq ft',
        rooms: ['Master Wing', 'Dual Dressing Suites', '4 Guest Bedrooms', 'Sky Lounge'],
        description: 'Private residential sanctuary connected by the architectural floating terrazzo stair.'
      }
    ],
    virtualTourRooms: [
      {
        id: 'room-1',
        name: 'Skyline Great Room',
        image: luxuryPenthouse,
        description: 'Soaring 24-foot double-height salon overlooking Lower Manhattan.'
      },
      {
        id: 'room-2',
        name: 'Marble Tasting Room',
        image: interiorLounge,
        description: 'Book-matched marble feature wall with custom sommelier storage.'
      }
    ]
  },
  {
    id: 'wilowin-03',
    title: 'The Bellagio Modernist Promontory',
    tagline: 'Modern hillside trophy estate overlooking the Los Angeles basin with private motor court.',
    price: 32000000,
    formattedPrice: '$32,000,000',
    city: 'Beverly Hills',
    state: 'CA',
    neighborhood: 'Trousdale Estates',
    address: '1048 Loma Vista Drive, Beverly Hills, CA 90210',
    bedrooms: 7,
    bathrooms: 11,
    sqft: 14200,
    lotSize: '2.1 Acres',
    yearBuilt: 2024,
    propertyType: 'Estate',
    status: 'For Sale',
    featuredImage: modernMansion,
    gallery: [modernMansion, heroEstate, interiorLounge, solsticePavilion],
    architect: 'SAOTA Architectural Practice',
    description:
      'Engineered atop a private promontory in exclusive Trousdale Estates, this monolithic contemporary compound commands sweeping vistas stretching from Downtown Los Angeles to Catalina Island. Masterfully sculpted from honed Roman travertine, architectural bronze, and glass, the residence boasts multi-tiered outdoor entertaining spaces, a floating glass-bottom cantilevered pool, and an automated 10-car subterranean gallery showcase.',
    keyHighlights: [
      'Promontory lot with 270-degree jetliner city and ocean views',
      'Subterranean 10-vehicle collector showroom gallery',
      'Full indoor wellness sanctuary with cold plunge, sauna, and steam',
      'Dual primary wings with custom Rimadesio dressing rooms',
      'Commercial-grade dual kitchens for private catering'
    ],
    amenities: [
      'Cantilevered Pool',
      '10-Car Collector Garage',
      'Cryo & Cold Plunge Spa',
      'Dolby Atmos Screening Room',
      'Wine & Cognac Tasting Salon',
      'Commercial Prep Kitchen',
      'Security Gatehouse',
      'Olive Tree Courtyard'
    ],
    hoaMonthly: 850,
    annualTax: 340000,
    coordinates: { lat: 34.0901, lng: -118.3972 },
    broker: {
      name: 'Camilla Moreau',
      title: 'Senior Broker, Beverly Hills & Bel Air',
      phone: '+1 (310) 775-3390',
      email: 'c.moreau@wilowin.com'
    },
    floorPlans: [
      {
        level: 'Entertaining Level',
        area: '6,800 sq ft',
        rooms: ['Grand Salon', 'Exhibition Kitchen', 'Catering Kitchen', 'Cantilevered Pool Deck'],
        description: 'Seamless glass panels open onto the illuminated 100-foot infinity deck.'
      },
      {
        level: 'Upper Private Wing',
        area: '4,600 sq ft',
        rooms: ['Presidential Suite', 'Private Office', 'Private Gym', '4 Guest Suites'],
        description: 'Complete privacy with dedicated security access and wrap-around viewing balconies.'
      },
      {
        level: 'Subterranean Sanctuary',
        area: '2,800 sq ft',
        rooms: ['10-Car Auto Gallery', 'Dolby Cinema', 'Cryo Wellness Center'],
        description: 'Automated hydraulic turntable and collector vehicle climate control.'
      }
    ],
    virtualTourRooms: [
      {
        id: 'room-1',
        name: 'Promontory Motor Court',
        image: modernMansion,
        description: 'Gated entrance with architectural bronze screens and ancient olive trees.'
      },
      {
        id: 'room-2',
        name: 'Horizon Terrace',
        image: heroEstate,
        description: '270-degree views stretching across the entire Los Angeles skyline.'
      }
    ]
  },
  {
    id: 'wilowin-04',
    title: 'The Black Pine Alpine Sanctuary',
    tagline: 'Minimalist alpine architectural refuge with blackened timber, stone, and ski-in access.',
    price: 15900000,
    formattedPrice: '$15,900,000',
    city: 'Aspen',
    state: 'CO',
    neighborhood: 'Red Mountain',
    address: '420 Willoughby Way, Aspen, CO 81611',
    bedrooms: 5,
    bathrooms: 7,
    sqft: 8150,
    lotSize: '3.6 Acres',
    yearBuilt: 2023,
    propertyType: 'Alpine Retreat',
    status: 'For Sale',
    featuredImage: forestSanctuary,
    gallery: [forestSanctuary, aspenRetreat, interiorLounge, solsticePavilion],
    architect: 'Olson Kundig Architects',
    description:
      'Nestled deep in Aspen’s towering pine and cedar woodlands, The Black Pine Alpine Sanctuary marries Nordic minimalism with Rocky Mountain grandeur. Built with charred yakisugi cedar, local Colorado granite, and massive insulated triple-pane glazing, this ski-in estate features radiant-heated slate flooring, double-sided hearths, an outdoor sunken stone fire pit terrace surrounded by misty pine forests, and a heated ski lounge with commercial boot driers.',
    keyHighlights: [
      'Charred Yakisugi timber and glass pavilion embedded in mature black pines',
      'Direct private ski trail access to Aspen Mountain',
      'Outdoor sunken river-stone fire pit lounge with architectural landscape lighting',
      'Triple-pane thermodynamic structural glass walls framing evergreen forest',
      'Custom heated stone terraces and cedar hot tub',
      'Heated 4-car garage with EV charging and ski tuning salon'
    ],
    amenities: [
      'Ski-in / Ski-out Access',
      'Private Black Pine Forest Grounds',
      'Sunken Stone Fire Hearth & Deck',
      'Radiant Heated Terraces',
      'Cedar Barrel Sauna & Hot Tub',
      'Custom Ski Equipment Salon',
      'Geothermal Heating System',
      'Wine & Tasting Vault'
    ],
    hoaMonthly: 600,
    annualTax: 142000,
    coordinates: { lat: 39.1911, lng: -106.8175 },
    broker: {
      name: 'Lukas Meier-Holt',
      title: 'Managing Director, Mountain & Alpine Markets',
      phone: '+1 (970) 925-8812',
      email: 'l.meier@wilowin.com'
    },
    floorPlans: [
      {
        level: 'Great Lodge Level',
        area: '4,200 sq ft',
        rooms: ['Granite Hearth Great Room', 'Dining Hall', 'Timber Kitchen', 'Pine Forest Deck'],
        description: '28-foot pitched timber ceiling with full-height glazing framing Aspen’s pristine pine forest.'
      },
      {
        level: 'Lower Wellness & Ski Salon',
        area: '3,950 sq ft',
        rooms: ['Ski Equipment Locker', 'Sauna & Steam', 'Bunk Room', 'Guest Suites'],
        description: 'Direct step-out onto groomed trails with heated exterior pathways.'
      }
    ],
    virtualTourRooms: [
      {
        id: 'room-1',
        name: 'Black Pine Forest Facade & Fire Pit',
        image: forestSanctuary,
        description: 'Charred Yakisugi cedar residence nestled in towering dark pines with outdoor sunken fire table.'
      },
      {
        id: 'room-2',
        name: 'Fireside Great Room',
        image: interiorLounge,
        description: 'Warm natural stone and timber interior with custom reading salon.'
      }
    ]
  },
  {
    id: 'wilowin-05',
    title: 'The Belvedere Coastal Sanctuary',
    tagline: 'Modernist concrete and cedar villa with expansive cantilevered oceanview terraces.',
    price: 21500000,
    formattedPrice: '$21,500,000',
    city: 'Carmel-by-the-Sea',
    state: 'CA',
    neighborhood: 'Highlands Oceanfront',
    address: '154 Highway 1, Carmel Highlands, CA 93923',
    bedrooms: 5,
    bathrooms: 6,
    sqft: 8400,
    lotSize: '1.8 Acres',
    yearBuilt: 2024,
    propertyType: 'Modern Villa',
    status: 'Exclusive Development',
    featuredImage: heroEstate,
    gallery: [heroEstate, waterfrontVilla, modernMansion, interiorLounge],
    architect: 'Marmol Radziner Design Group',
    description:
      'Nestled into the dramatic rocky coastline of Carmel Highlands, this masterwork integrates board-formed concrete and warm cedar volumes stepping naturally with the contours of the bluff. Expansive sliding glass walls retract into structural pockets, linking open living spaces with dramatic cantilevered terraces and fire tables hovering above crashing waves.',
    keyHighlights: [
      'Dramatic coastal bluff site with complete privacy',
      'Integrated fire features and sunken evening observation terrace',
      'Architectural wine cellar with bespoke Italian joinery',
      'Engineered seismic and marine-grade stainless detailing',
      'Passive solar design with high-efficiency radiant hydronic floors'
    ],
    amenities: [
      'Oceanfront Fire Terraces',
      'Zero-Edge Horizon Pool',
      'Wine & Charcuterie Tasting Room',
      'Outdoor Kitchen & Wood Oven',
      'Primary Spa Wing',
      'Staff Quarters & Guest Suite',
      'Solar Battery Microgrid',
      'Private Coastal Sanctuary'
    ],
    hoaMonthly: 450,
    annualTax: 198000,
    coordinates: { lat: 36.4952, lng: -121.9328 },
    broker: {
      name: 'Victoria Sutherland',
      title: 'Managing Director, Coastal California',
      phone: '+1 (310) 928-1120',
      email: 'v.sutherland@wilowin.com'
    },
    floorPlans: [
      {
        level: 'Coastline Terrace Level',
        area: '4,800 sq ft',
        rooms: ['Main Salon', 'Ocean Kitchen', 'Dining Pavilion', 'Observation Deck'],
        description: 'Floor-to-ceiling retractable glass looking out over the Pacific breakers.'
      },
      {
        level: 'Private Suites Level',
        area: '3,600 sq ft',
        rooms: ['Ocean Primary Suite', 'Stone Bath', '3 Guest Suites', 'Library'],
        description: 'Private cantilevered volumes sheltered by mature Monterey cypress trees.'
      }
    ],
    virtualTourRooms: [
      {
        id: 'room-1',
        name: 'Blufftop Pool & Sunken Hearth',
        image: heroEstate,
        description: 'Evening fire table and horizon pool glowing at twilight.'
      },
      {
        id: 'room-2',
        name: 'Travertine Coastal Patio',
        image: waterfrontVilla,
        description: 'Sunlit travertine terrace overlooking the ocean rocks.'
      }
    ]
  },
  {
    id: 'wilowin-06',
    title: 'The Solstice Heights Estate Collection',
    tagline: 'Limited release of three signature villas designed for dramatic elevation and sky views.',
    price: 27900000,
    formattedPrice: '$27,900,000',
    city: 'Zurich',
    state: 'Switzerland',
    neighborhood: 'Zürichberg Ridge',
    address: 'Zürichbergstrasse 180, 8044 Zürich, Switzerland',
    bedrooms: 6,
    bathrooms: 8,
    sqft: 11200,
    lotSize: '2.4 Acres',
    yearBuilt: 2025,
    propertyType: 'Estate',
    status: 'Exclusive Development',
    featuredImage: solsticePavilion,
    gallery: [solsticePavilion, heroEstate, interiorLounge, luxuryPenthouse],
    architect: 'Peter Zumthor Studio Collaborations',
    description:
      'Commanding the prestigious Zürichberg heights overlooking Lake Zurich and the Swiss Alps, The Solstice Heights Estate offers an uncompromising standard of European architectural craftsmanship. Featuring Valser quartzite stonework, hand-finished Swiss walnut joinery, and an outdoor fire lounge terrace perched high above the lake basin.',
    keyHighlights: [
      'Unobstructed alpine and Lake Zurich vistas',
      'Precision Swiss engineering with Minergie-P eco certification',
      'Valser quartzite indoor wellness pool and steam bath',
      'Private landscaped parkland designed by Piet Oudolf Studio',
      'Secure high-spec vault and biometric access systems'
    ],
    amenities: [
      'Lake & Alpine Panorama',
      'Indoor Stone Wellness Spa',
      'Fire Pit Terrace Lounge',
      'Wine Gallery & Tasting Room',
      'Private Estate Parkland',
      'Underground Multi-car Garage',
      'Biometric Security System',
      'Guest House Pavilion'
    ],
    hoaMonthly: 2100,
    annualTax: 120000,
    coordinates: { lat: 47.3822, lng: 8.5714 },
    broker: {
      name: 'Henrik von Bern',
      title: 'Head of European Family Office Advisory',
      phone: '+41 44 214 9900',
      email: 'h.vonbern@wilowin.ch'
    },
    floorPlans: [
      {
        level: 'Belvedere Terrace',
        area: '5,800 sq ft',
        rooms: ['Grand Salon', 'Alpine Hearth', 'Formal Dining', 'Lake View Terrace'],
        description: 'Direct views of Lake Zurich with open fire tables and outdoor entertaining spaces.'
      },
      {
        level: 'Master Suites Gallery',
        area: '5,400 sq ft',
        rooms: ['Primary Swiss Suite', 'Valser Quartzite Bath', 'Guest Suites', 'Private Spa'],
        description: 'Hand-finished walnut panelling and heated quartzite stone surfaces.'
      }
    ],
    virtualTourRooms: [
      {
        id: 'room-1',
        name: 'Alpine Panoramic Fire Terrace',
        image: solsticePavilion,
        description: 'Sunset terrace with fire table overlooking the lake and mountain peaks.'
      },
      {
        id: 'room-2',
        name: 'Calacatta & Bronze Salon',
        image: interiorLounge,
        description: 'Interior architectural lounge with custom wine display.'
      }
    ]
  }
];

export const WILOWIN_DEVELOPMENTS = [
  {
    id: 'dev-01',
    name: 'The Solstice Ridge Collection',
    location: 'Zürichberg & St. Moritz, Switzerland',
    architect: 'Peter Zumthor Studio & Atelier Wilowin',
    units: '4 Signature Villas',
    completion: 'Q3 2026',
    priceFrom: '$26,000,000',
    status: 'Private Preview',
    description: 'A limited portfolio of 4 hillside residences carved into native Alpine quartzite with cantilevered fire terraces and thermal spas.',
    image: solsticePavilion,
    features: ['Valser Quartzite Architecture', 'Geothermal Zero-Carbon', 'Private Wine Vaults', 'Dedicated Estate Concierge']
  },
  {
    id: 'dev-02',
    name: 'The Malibu Horizon Pavilion',
    location: 'Point Dume Coastal Bluff, California',
    architect: 'Kappe & Olson Atelier',
    units: '2 Oceanfront Sanctuaries',
    completion: 'Q1 2026',
    priceFrom: '$18,500,000',
    status: 'Under Construction',
    description: 'Ultra-modern glass and board-formed concrete residences with private stairs down to secluded coves and 85-foot infinity pools.',
    image: waterfrontVilla,
    features: ['Vanishing Fleetwood Glass', 'Private Beach Staircase', 'Automated Microgrid', 'Subterranean 6-Car Gallery']
  },
  {
    id: 'dev-03',
    name: 'The Obsidian Tower Residences',
    location: 'Tribeca & Soho Border, New York',
    architect: 'Herzog & de Meuron',
    units: '12 Full-Floor & Duplex Residences',
    completion: 'Ready for Occupancy',
    priceFrom: '$16,200,000',
    status: 'Final Release',
    description: 'Bespoke sculptural sky residences with monolithic fireplaces, private loggias, and 24-hour dedicated white-glove team.',
    image: luxuryPenthouse,
    features: ['Key-Lock Private Elevator', '1,800 sq ft Loggias', 'Private Dining Salon', 'Olympic Length Lap Pool']
  }
];

export const WILOWIN_STATS = [
  { label: 'Transacted Volume', value: '$2.4B+', detail: 'Verified global sales in 2024–2026' },
  { label: 'Average Days to Contract', value: '38 Days', detail: '3.4x faster than luxury market avg' },
  { label: 'Private Advisory Network', value: '18 Hubs', detail: 'Beverly Hills, Manhattan, Zurich, London, Aspen' },
  { label: 'Client Retention & Referrals', value: '98.6%', detail: 'Discreet institutional & private family offices' }
];

export const WILOWIN_TESTIMONIALS = [
  {
    quote: 'Wilowin operates with an architectural discernment that standard luxury brokers simply cannot replicate. They secured the private acquisition of our Point Dume property with absolute confidentiality and precision.',
    author: 'Elena & Marcus Vance',
    role: 'Principal, Vance Architectural Foundation',
    location: 'Malibu & Geneva'
  },
  {
    quote: 'From private discreet viewings to bespoke mortgage structuring for our family office, Wilowin delivered an effortless acquisition of our Tribeca penthouse.',
    author: 'David Chen-Laurent',
    role: 'Managing Partner, Sterling Global Capital',
    location: 'New York & Zurich'
  }
];

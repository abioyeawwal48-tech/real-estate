import heroFashion from '../assets/images/hero_wilowin_fashion_1792839009969.jpg';
import ankaraFabrics from '../assets/images/fashion_ankara_fabrics_1792839011572.jpg';
import laceOccasion from '../assets/images/fashion_lace_occasion_1792839012057.jpg';
import bespokeTailoring from '../assets/images/fashion_bespoke_tailoring_1792839012829.jpg';
import traditionalRegal from '../assets/images/fashion_traditional_regal_1792839013320.jpg';
import readyToWear from '../assets/images/fashion_ready_to_wear_1792839013594.jpg';
import { Product, Service, BusinessContactConfig } from '../types/fashion';

export {
  heroFashion,
  ankaraFabrics,
  laceOccasion,
  bespokeTailoring,
  traditionalRegal,
  readyToWear
};

export const INITIAL_BUSINESS_CONFIG: BusinessContactConfig = {
  phone: '+234 (0) 800 945 6946',
  whatsappNumber: '+2348009456946',
  email: 'info@wilowintextiles.com',
  address: 'Plot 14 Fashion & Creative District, Victoria Island, Lagos, Nigeria',
  hours: 'Mon – Fri: 9:00 AM – 6:30 PM | Sat: 10:00 AM – 5:00 PM (Sun: Closed)',
  socialInstagram: '@wilowintextiles',
  socialFacebook: 'Wilowin Textiles & Clothing',
  socialTikTok: '@wilowinfashion'
};

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 'prod-01',
    name: 'Royale Dutch Wax Ankara (6 Yards)',
    category: 'African & Ankara Fabrics',
    description: '100% premium combed cotton with deep indigo and metallic gold detailing. Fade-resistant, colorfast wax print for structured suits, dresses, and traditional wraps.',
    priceGuide: 'Sample Guide: ₦28,000 / 6 Yards',
    image: ankaraFabrics,
    material: '100% Premium Cotton Wax Print',
    suitability: ['Tailored Suits', 'Occasion Dresses', 'Corporate Blouses', 'Aso-Ebi'],
    isSample: true
  },
  {
    id: 'prod-02',
    name: 'Gilded French Cord Lace with Crystal Beads',
    category: 'Lace & Occasion Fabrics',
    description: 'High-end Swiss voile and French corded lace featuring intricate hand-beaded floral clusters and shimmering metallic thread embroidery for weddings and banquets.',
    priceGuide: 'Sample Guide: ₦85,000 / 5 Yards',
    image: laceOccasion,
    material: 'Beaded French Cord & Voile',
    suitability: ['Bridal Outfits', 'Aso-Ebi Occasions', 'Evening Gowns', 'Mother of the Day'],
    isSample: true
  },
  {
    id: 'prod-03',
    name: 'The Emerald Sovereign Regal Gala Gown',
    category: 'Traditional & Cultural Outfits',
    description: 'Bespoke hand-crafted traditional gown with hand-beaded brocade corsetry, flared majestic train, and complementary structured pleated Gele headpiece.',
    priceGuide: 'Sample Guide: From ₦120,000 (Custom Tailored)',
    image: traditionalRegal,
    material: 'Brocade & Embellished Velvet',
    suitability: ['Weddings', 'Chieftaincy Celebrations', 'State Banquets', 'Milestone Galas'],
    isSample: true
  },
  {
    id: 'prod-04',
    name: 'Modern Asymmetric Crepe & Ankara Two-Piece',
    category: 'Ready-to-Wear Clothing',
    description: 'Crisp off-white crepe sleeveless cowl top with geometric Ankara fabric inlay, paired with tailored straight-leg trousers. Effortless day-to-evening sophistication.',
    priceGuide: 'Sample Guide: ₦42,000 (Sizes 8 - 18)',
    image: readyToWear,
    material: 'Stretch Crepe & Authentic Wax Print',
    suitability: ['Corporate Events', 'Cocktail Evenings', 'Casual Luxury', 'Sunday Brunch'],
    isSample: true
  },
  {
    id: 'prod-05',
    name: 'Artisanal Savile-Cut Mens Bespoke Kaftan',
    category: 'Bespoke & Custom-Made',
    description: 'Precision-tailored wool-blend Kaftan with geometric neckline embroidery, concealed placket, and tapered trousers. Hand-finished by master tailors.',
    priceGuide: 'Sample Guide: From ₦65,000',
    image: bespokeTailoring,
    material: 'Super 120s Wool & Cotton Blend',
    suitability: ['Groomsmen Attire', 'Executive Conferences', 'Formal Dinners'],
    isSample: true
  },
  {
    id: 'prod-06',
    name: 'Contemporary Heritage Runway Blazer',
    category: 'Corporate & Casual Wear',
    description: 'Structured single-breasted blazer in textured jacquard print with notched lapels and satin lining. Perfect power statement for modern executives.',
    priceGuide: 'Sample Guide: ₦55,000',
    image: heroFashion,
    material: 'Jacquard Brocade & Silk Lining',
    suitability: ['Executive Meetings', 'Speaking Engagements', 'Fashion Exhibitions'],
    isSample: true
  }
];

export const SAMPLE_SERVICES: Service[] = [
  {
    id: 'serv-01',
    title: 'Wholesale & Retail Fabric Sourcing',
    shortDesc: 'Curated selection of premium African Ankara wax prints, imported Swiss laces, brocades, and silks.',
    longDesc: 'We supply high-grade fabrics directly to designers, individuals, and event planners. Whether you need 5 yards for a special dress or 500 yards for group uniform Aso-Ebi, we provide consistent quality and authentic designs.',
    image: ankaraFabrics,
    features: ['Colorfast guarantee', 'Bulk wholesale discounts', 'Direct designer swatches', 'Doorstep delivery'],
    turnaroundTime: 'Immediate dispatch for in-stock rolls',
    idealFor: 'Designers, individuals, fashion houses, event planners'
  },
  {
    id: 'serv-02',
    title: 'Custom Tailoring & Garment Production',
    shortDesc: 'Precision bespoke tailoring tailored specifically to your unique body measurements and stylistic taste.',
    longDesc: 'From pattern drafting to final fitting, our master tailors work with your chosen fabrics to create impeccably finished outfits that drape flawlessly. We accommodate both contemporary silhouettes and traditional styles.',
    image: bespokeTailoring,
    features: ['Detailed measurement session', 'Custom pattern development', 'Multiple fitting checkpoints', 'Impeccable seam finishes'],
    turnaroundTime: '7 – 14 business days (Express available)',
    idealFor: 'Individual clients, weddings, executive wardrobes'
  },
  {
    id: 'serv-03',
    title: 'Aso-Ebi & Special Event Group Production',
    shortDesc: 'End-to-end fabric curation and synchronized tailoring for weddings, anniversaries, and family celebrations.',
    longDesc: 'Take the stress out of event coordination. Wilowin manages your event colors, fabric sourcing, packaging, and coordinated tailoring for wedding parties, ensuring flawless harmony across all guests.',
    image: traditionalRegal,
    features: ['Coordinated color palettes', 'Custom souvenir packaging', 'Bulk measurement capture', 'Uniform sewing standards'],
    turnaroundTime: '3 – 5 weeks before event date',
    idealFor: 'Brides, event hosts, family celebrations, cultural galas'
  },
  {
    id: 'serv-04',
    title: 'Bulk Corporate & Institutional Uniforms',
    shortDesc: 'High-volume clothing manufacturing for retail brands, hospitality, corporate offices, and schools.',
    longDesc: 'Our garment production unit handles large-quantity runs with rigid quality control, accurate sizing standards, and durable textile selection. Branded embroidery and custom labeling available.',
    image: readyToWear,
    features: ['Rigid quality assurance', 'Industrial overlocking and stitching', 'Custom branding & tags', 'Scalable production capacity'],
    turnaroundTime: 'Agreed based on volume',
    idealFor: 'Corporations, retail brands, hotels, educational institutions'
  }
];

export const SAMPLE_LOOKBOOK = [
  {
    id: 'lb-1',
    title: 'The Sovereign Collection',
    category: 'Haute Couture',
    image: heroFashion,
    description: 'Four signature evening statements celebrating architectural drapes and West African heritage.'
  },
  {
    id: 'lb-2',
    title: 'Hand-Selected Ankara Textiles',
    category: 'Textile Gallery',
    image: ankaraFabrics,
    description: 'Textile rolls featuring gold leaf metallic accents and deep organic wax dyes.'
  },
  {
    id: 'lb-3',
    title: 'Occasion Beadwork & French Lace',
    category: 'Textile Gallery',
    image: laceOccasion,
    description: 'Intricate corded lace detailed with pearls and crystals for society weddings.'
  },
  {
    id: 'lb-4',
    title: 'The Master Tailor Atelier',
    category: 'Craftsmanship',
    image: bespokeTailoring,
    description: 'Behind the seams: Hand-basting, pattern alignment, and bespoke tailoring in progress.'
  },
  {
    id: 'lb-5',
    title: 'The Golden Gala Gele & Gown',
    category: 'Traditional Luxury',
    image: traditionalRegal,
    description: 'Regal emerald green occasion gown paired with an intricately folded matching Gele.'
  },
  {
    id: 'lb-6',
    title: 'Contemporary Minimalist Chic',
    category: 'Ready-to-Wear',
    image: readyToWear,
    description: 'Clean modern cuts infused with subtle heritage textile borders for versatile luxury.'
  }
];

export const FAQS = [
  {
    question: 'How do I place an order for fabrics or custom tailoring?',
    answer: 'You can easily browse our collection online and click "Make an Enquiry" or use our Customer Enquiry Form. If you need custom tailoring, you can submit your measurements online or book an appointment at our showroom.'
  },
  {
    question: 'How do custom measurements work if I cannot visit in person?',
    answer: 'We provide a simple step-by-step measurement guide with diagrams. You can also connect with our tailoring team over a video call on WhatsApp for guided measurements.'
  },
  {
    question: 'What is the standard turnaround time for bespoke tailoring?',
    answer: 'Standard bespoke orders typically take 7 to 14 working days from fabric selection to final fitting. For urgent requests, we offer an expedited express service depending on our production schedule.'
  },
  {
    question: 'Do you handle Aso-Ebi and bulk orders for events?',
    answer: 'Yes! We specialize in group Aso-Ebi fabric sourcing and coordinated outfit production for weddings and milestone celebrations. We offer attractive tiered wholesale pricing for bulk purchases.'
  },
  {
    question: 'Can I provide my own fabric for tailoring?',
    answer: 'Yes, you are welcome to bring your own fabric to our atelier for custom sewing, or choose from our extensive in-house selection of premium Ankara, laces, and wools.'
  },
  {
    question: 'Do you offer nationwide and international shipping?',
    answer: 'Yes, we deliver across all states via insured couriers, and ship internationally (USA, UK, Canada, Europe) via DHL Express with tracking provided.'
  }
];

export const SAMPLE_TESTIMONIALS = [
  {
    id: 't-1',
    quote: 'Wilowin Textiles supplied the Aso-Ebi for my sister’s wedding and tailored outfits for our 12 bridesmaids. The fabrics were top quality and every single dress fitted like a glove. Truly exceptional service!',
    client: 'Adewale & Folashade O.',
    occasion: 'Lagos Wedding Celebration'
  },
  {
    id: 't-2',
    quote: 'The quality of their Ankara wax prints is unmatched—no color bleed after multiple washes. Their bespoke tailoring turn-around time was prompt and professional.',
    client: 'Chidinma N.',
    occasion: 'Corporate Executive Wardrobe'
  },
  {
    id: 't-3',
    quote: 'Ordered from the UK for our anniversary gala. The measurement guide was so accurate that we didn’t need any alterations upon arrival. Highly recommended!',
    client: 'Marcus & Beverly T.',
    occasion: 'International Client (London)'
  }
];

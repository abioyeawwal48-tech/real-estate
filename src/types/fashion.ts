export type ProductCategory =
  | 'All'
  | 'African & Ankara Fabrics'
  | 'Lace & Occasion Fabrics'
  | 'Ready-to-Wear Clothing'
  | 'Traditional & Cultural Outfits'
  | 'Corporate & Casual Wear'
  | 'Bespoke & Custom-Made'
  | 'Fashion Accessories';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  priceGuide: string;
  image: string;
  material: string;
  suitability: string[];
  isSample: boolean;
}

export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  image: string;
  features: string[];
  turnaroundTime: string;
  idealFor: string;
}

export type EnquiryType =
  | 'Fabric Purchase'
  | 'Ready-to-Wear Clothing'
  | 'Custom Tailoring'
  | 'Bulk Order'
  | 'Special Occasion Outfit'
  | 'Partnership'
  | 'Other';

export type ContactMethod = 'WhatsApp' | 'Phone Call' | 'Email';

export type EnquiryStatus = 'new' | 'in_progress' | 'responded' | 'completed';

export interface CustomerEnquiry {
  id: string;
  referenceCode: string;
  fullName: string;
  phone: string;
  email?: string;
  preferredContactMethod: ContactMethod;
  enquiryType: EnquiryType;
  targetItem: string;
  quantity?: number;
  budgetRange?: string;
  preferredDate?: string;
  message: string;
  referenceImageUrl?: string;
  createdAt: string;
  status: EnquiryStatus;
  notes?: string;
}

export interface BusinessContactConfig {
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  hours: string;
  socialInstagram: string;
  socialFacebook: string;
  socialTikTok: string;
}

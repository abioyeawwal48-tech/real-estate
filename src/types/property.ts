export interface Property {
  id: string;
  title: string;
  tagline: string;
  price: number;
  formattedPrice: string;
  city: string;
  state: string;
  neighborhood: string;
  address: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  lotSize: string;
  yearBuilt: number;
  propertyType: 'Estate' | 'Penthouse' | 'Waterfront' | 'Alpine Retreat' | 'Modern Villa';
  status: 'For Sale' | 'Under Contract' | 'Exclusive Development';
  featuredImage: string;
  gallery: string[];
  architect: string;
  description: string;
  keyHighlights: string[];
  amenities: string[];
  hoaMonthly: number;
  annualTax: number;
  coordinates: {
    lat: number;
    lng: number;
  };
  floorPlans?: {
    level: string;
    area: string;
    rooms: string[];
    description: string;
  }[];
  virtualTourRooms?: {
    id: string;
    name: string;
    image: string;
    description: string;
  }[];
  broker: {
    name: string;
    title: string;
    phone: string;
    email: string;
  };
}

export interface MortgageCalculation {
  homePrice: number;
  downPaymentPercent: number;
  interestRate: number;
  loanTermYears: number;
  annualPropertyTaxRate: number;
  annualHomeInsurance: number;
  monthlyHOA: number;
}

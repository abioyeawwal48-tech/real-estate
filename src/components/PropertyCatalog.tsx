import React, { useState, useMemo } from 'react';
import {
  Bed,
  Bath,
  Maximize2,
  Calendar,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  SlidersHorizontal,
  MapPin,
  ArrowUpRight,
  Map as MapIcon
} from 'lucide-react';
import { Property } from '../types/property';

interface PropertyCatalogProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
  onScheduleTour: (property: Property) => void;
  savedIds: string[];
  onToggleSave: (propertyId: string) => void;
  initialLocation?: string;
  initialType?: string;
  initialMaxPrice?: number;
}

export const PropertyCatalog: React.FC<PropertyCatalogProps> = ({
  properties,
  onSelectProperty,
  onScheduleTour,
  savedIds,
  onToggleSave,
  initialLocation = 'All',
  initialType = 'All',
  initialMaxPrice = 35000000
}) => {
  const [activeType, setActiveType] = useState<string>(initialType);
  const [activeLocation, setActiveLocation] = useState<string>(initialLocation);
  const [maxPrice, setMaxPrice] = useState<number>(initialMaxPrice);
  const [minBedrooms, setMinBedrooms] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'sqft' | 'year'>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'map'>('grid');
  const [selectedMapPropertyId, setSelectedMapPropertyId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Image carousel index map per card
  const [cardImageIndex, setCardImageIndex] = useState<Record<string, number>>({});

  const handleNextImage = (e: React.MouseEvent, propId: string, galleryLength: number) => {
    e.stopPropagation();
    setCardImageIndex((prev) => ({
      ...prev,
      [propId]: ((prev[propId] || 0) + 1) % galleryLength
    }));
  };

  const handlePrevImage = (e: React.MouseEvent, propId: string, galleryLength: number) => {
    e.stopPropagation();
    setCardImageIndex((prev) => ({
      ...prev,
      [propId]: ((prev[propId] || 0) - 1 + galleryLength) % galleryLength
    }));
  };

  const filteredProperties = useMemo(() => {
    return properties.filter((prop) => {
      // Type filter
      if (activeType !== 'All' && prop.propertyType !== activeType) return false;

      // Location filter
      if (activeLocation !== 'All' && prop.city !== activeLocation) return false;

      // Price filter
      if (prop.price > maxPrice) return false;

      // Bedrooms filter
      if (minBedrooms > 0 && prop.bedrooms < minBedrooms) return false;

      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = prop.title.toLowerCase().includes(query);
        const matchesCity = prop.city.toLowerCase().includes(query);
        const matchesArchitect = prop.architect.toLowerCase().includes(query);
        const matchesNeighborhood = prop.neighborhood.toLowerCase().includes(query);
        if (!matchesTitle && !matchesCity && !matchesArchitect && !matchesNeighborhood) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'sqft') return b.sqft - a.sqft;
      if (sortBy === 'year') return b.yearBuilt - a.yearBuilt;
      return 0;
    });
  }, [properties, activeType, activeLocation, maxPrice, minBedrooms, searchQuery, sortBy]);

  const typeCategories = [
    { label: 'All Residences', value: 'All' },
    { label: 'Private Estates', value: 'Estate' },
    { label: 'Sky Penthouses', value: 'Penthouse' },
    { label: 'Waterfront & Coastal', value: 'Waterfront' },
    { label: 'Alpine Retreats', value: 'Alpine Retreat' },
    { label: 'Modern Villas', value: 'Modern Villa' }
  ];

  return (
    <section id="catalog" className="py-16 lg:py-24 bg-[#FAF9F5] border-t border-[#ECE9E1]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#826E4B] mb-2">
              Available Portfolio
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#17181C]">
              Distinguished Wilowin Residences
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#61636C] max-w-xl">
              Each estate is an authentic architectural commission verified for pedigree, craftsmanship, and secluded exclusivity.
            </p>
          </div>

          {/* View mode toggle */}
          <div className="flex items-center gap-2 self-start md:self-auto bg-[#EDEAE3] p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white text-[#17181C] shadow-xs'
                  : 'text-[#61636C] hover:text-[#17181C]'
              }`}
              title="Grid View"
              aria-label="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-colors ${
                viewMode === 'list'
                  ? 'bg-white text-[#17181C] shadow-xs'
                  : 'text-[#61636C] hover:text-[#17181C]'
              }`}
              title="List View"
              aria-label="List View"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode('map');
                if (!selectedMapPropertyId && filteredProperties.length > 0) {
                  setSelectedMapPropertyId(filteredProperties[0].id);
                }
              }}
              className={`p-2 rounded-md transition-colors ${
                viewMode === 'map'
                  ? 'bg-white text-[#17181C] shadow-xs'
                  : 'text-[#61636C] hover:text-[#17181C]'
              }`}
              title="Interactive Enclave Map"
              aria-label="Interactive Enclave Map"
            >
              <MapIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Filter Controls: Interactive segmented controls */}
        <div className="space-y-4 mb-8">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {typeCategories.map((cat) => {
              const active = activeType === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setActiveType(cat.value)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#17181C] text-white shadow-xs'
                      : 'bg-[#EDEAE3] text-[#54565C] hover:bg-[#E3DFD6] hover:text-[#17181C]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Secondary Filter Bar */}
          <div className="bg-white rounded-xl border border-[#E2DFD7] p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by city, architect, or address..."
                className="w-full text-sm bg-[#FAF9F5] border border-[#E5E2D9] rounded-lg pl-3 pr-8 py-2 text-[#17181C] placeholder-[#8E9097] focus:outline-hidden focus:border-[#17181C]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#8E9097] hover:text-[#17181C]"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Quick Dropdowns */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
              {/* Location Select */}
              <div className="flex items-center gap-2 text-xs text-[#54565C] shrink-0">
                <span className="font-semibold uppercase tracking-wider">City:</span>
                <select
                  value={activeLocation}
                  onChange={(e) => setActiveLocation(e.target.value)}
                  className="text-xs font-medium text-[#17181C] bg-[#FAF9F5] border border-[#E5E2D9] rounded-md px-2.5 py-1.5 focus:outline-hidden"
                >
                  <option value="All">All Locations</option>
                  <option value="Big Sur">Big Sur</option>
                  <option value="Malibu">Malibu</option>
                  <option value="New York">New York</option>
                  <option value="Beverly Hills">Beverly Hills</option>
                  <option value="Aspen">Aspen</option>
                  <option value="Carmel-by-the-Sea">Carmel</option>
                  <option value="Zurich">Zurich</option>
                </select>
              </div>

              {/* Bedrooms */}
              <div className="flex items-center gap-2 text-xs text-[#54565C] shrink-0">
                <span className="font-semibold uppercase tracking-wider">Beds:</span>
                <select
                  value={minBedrooms}
                  onChange={(e) => setMinBedrooms(Number(e.target.value))}
                  className="text-xs font-medium text-[#17181C] bg-[#FAF9F5] border border-[#E5E2D9] rounded-md px-2.5 py-1.5 focus:outline-hidden"
                >
                  <option value={0}>Any</option>
                  <option value={4}>4+ Beds</option>
                  <option value={5}>5+ Beds</option>
                  <option value={6}>6+ Beds</option>
                  <option value={7}>7+ Beds</option>
                </select>
              </div>

              {/* Sort By */}
              <div className="flex items-center gap-2 text-xs text-[#54565C] shrink-0">
                <span className="font-semibold uppercase tracking-wider">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="text-xs font-medium text-[#17181C] bg-[#FAF9F5] border border-[#E5E2D9] rounded-md px-2.5 py-1.5 focus:outline-hidden"
                >
                  <option value="featured">Wilowin Curated</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="sqft">Living Area (Sq Ft)</option>
                  <option value="year">Newest Architecture</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Results Counter & Active Filters indicator */}
        <div className="flex items-center justify-between text-xs text-[#73757D] mb-6">
          <div className="font-mono tabular-nums">
            Showing <strong className="text-[#17181C] font-semibold">{filteredProperties.length}</strong> verified residences
          </div>
          {(activeType !== 'All' || activeLocation !== 'All' || searchQuery || minBedrooms > 0) && (
            <button
              type="button"
              onClick={() => {
                setActiveType('All');
                setActiveLocation('All');
                setSearchQuery('');
                setMinBedrooms(0);
                setMaxPrice(35000000);
              }}
              className="text-xs font-medium text-[#17181C] hover:underline"
            >
              Reset All Filters
            </button>
          )}
        </div>

        {/* Empty State */}
        {filteredProperties.length === 0 && (
          <div className="bg-white rounded-2xl border border-[#E2DFD7] p-12 text-center max-w-xl mx-auto my-12">
            <SlidersHorizontal className="w-8 h-8 text-[#989AA2] mx-auto mb-3" />
            <h3 className="text-xl font-serif text-[#17181C]">No residences match criteria</h3>
            <p className="mt-2 text-sm text-[#61636C]">
              We frequently handle off-market private acquisitions that are not publicly displayed.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveType('All');
                setActiveLocation('All');
                setSearchQuery('');
                setMinBedrooms(0);
                setMaxPrice(35000000);
              }}
              className="mt-6 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#17181C] rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Property Grid View */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property) => {
              const currentImgIndex = cardImageIndex[property.id] || 0;
              const isSaved = savedIds.includes(property.id);
              const currentImage = property.gallery[currentImgIndex] || property.featuredImage;

              return (
                <div
                  key={property.id}
                  onClick={() => onSelectProperty(property)}
                  className="group bg-white rounded-xl border border-[#E2DFD7] overflow-hidden flex flex-col hover:border-[#17181C] transition-all duration-300 cursor-pointer shadow-xs hover:shadow-md"
                >
                  {/* Visual Container with Carousel */}
                  <div className="relative aspect-4/3 bg-[#EFECE6] overflow-hidden">
                    <img
                      src={currentImage}
                      alt={property.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    />

                    {/* Gradient Scrim for Top Actions */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent pointer-events-none" />

                    {/* Property Status Label (Clean unboxed typography) */}
                    <div className="absolute top-3.5 left-4 text-[11px] font-semibold tracking-wider uppercase text-white/95 drop-shadow-sm">
                      {property.status}
                    </div>

                    {/* Save Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSave(property.id);
                      }}
                      aria-label={isSaved ? 'Remove from saved' : 'Save residence'}
                      className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-colors ${
                        isSaved
                          ? 'bg-[#17181C] text-white'
                          : 'bg-white/80 text-[#17181C] hover:bg-white'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                    </button>

                    {/* Gallery Carousel Controls */}
                    {property.gallery.length > 1 && (
                      <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={(e) => handlePrevImage(e, property.id, property.gallery.length)}
                          className="p-1.5 rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors"
                          aria-label="Previous photo"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleNextImage(e, property.id, property.gallery.length)}
                          className="p-1.5 rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors"
                          aria-label="Next photo"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}

                    {/* Carousel Indicator Dots */}
                    <div className="absolute bottom-3 right-3 flex items-center gap-1">
                      {property.gallery.map((_, idx) => (
                        <div
                          key={idx}
                          className={`w-1.5 h-1.5 rounded-full transition-all ${
                            idx === currentImgIndex ? 'bg-white w-3' : 'bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Property Card Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Price and Neighborhood */}
                      <div className="flex items-baseline justify-between gap-2 mb-1.5">
                        <div className="text-xl font-serif font-bold text-[#17181C] font-mono tabular-nums">
                          {property.formattedPrice}
                        </div>
                        <div className="text-xs text-[#73757D] flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#826E4B]" />
                          <span>{property.city}, {property.state}</span>
                        </div>
                      </div>

                      <h3 className="text-base font-semibold text-[#17181C] group-hover:text-[#826E4B] transition-colors line-clamp-1">
                        {property.title}
                      </h3>

                      <p className="mt-1 text-xs text-[#61636C] line-clamp-2 font-light">
                        {property.tagline}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[#EFECE6]">
                      {/* Clean Unboxed Metadata with · separator */}
                      <div className="flex items-center gap-2 text-xs text-[#54565C] font-mono tabular-nums flex-wrap">
                        <span className="flex items-center gap-1">
                          <Bed className="w-3.5 h-3.5 text-[#8E9097]" />
                          {property.bedrooms} Beds
                        </span>
                        <span aria-hidden="true" className="text-[#B3B1A9]">·</span>
                        <span className="flex items-center gap-1">
                          <Bath className="w-3.5 h-3.5 text-[#8E9097]" />
                          {property.bathrooms} Baths
                        </span>
                        <span aria-hidden="true" className="text-[#B3B1A9]">·</span>
                        <span className="flex items-center gap-1">
                          <Maximize2 className="w-3.5 h-3.5 text-[#8E9097]" />
                          {property.sqft.toLocaleString()} sq ft
                        </span>
                      </div>

                      {/* Card Action Row */}
                      <div className="mt-3.5 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectProperty(property);
                          }}
                          className="text-xs font-semibold text-[#17181C] group-hover:underline flex items-center gap-1"
                        >
                          View Details
                          <ArrowUpRight className="w-3 h-3" />
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onScheduleTour(property);
                          }}
                          className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#17181C] bg-[#FAF9F5] border border-[#DCD9D0] rounded-md hover:bg-[#17181C] hover:text-white transition-colors"
                        >
                          Tour Estate
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Property List View */}
        {viewMode === 'list' && (
          <div className="space-y-4">
            {filteredProperties.map((property) => {
              const isSaved = savedIds.includes(property.id);

              return (
                <div
                  key={property.id}
                  onClick={() => onSelectProperty(property)}
                  className="group bg-white rounded-xl border border-[#E2DFD7] overflow-hidden flex flex-col md:flex-row hover:border-[#17181C] transition-all duration-300 cursor-pointer shadow-xs"
                >
                  <div className="relative w-full md:w-80 h-56 md:h-auto bg-[#EFECE6] shrink-0">
                    <img
                      src={property.featuredImage}
                      alt={property.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 text-[11px] font-semibold uppercase tracking-wider text-white bg-black/60 px-2 py-0.5 rounded-sm">
                      {property.propertyType}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                        <h3 className="text-xl font-serif font-bold text-[#17181C]">
                          {property.title}
                        </h3>
                        <div className="text-2xl font-serif font-bold text-[#17181C] font-mono tabular-nums">
                          {property.formattedPrice}
                        </div>
                      </div>

                      <div className="text-xs text-[#73757D] flex items-center gap-1.5 mb-2">
                        <MapPin className="w-3.5 h-3.5 text-[#826E4B]" />
                        <span>{property.address}</span>
                      </div>

                      <p className="text-xs sm:text-sm text-[#61636C] font-light line-clamp-2">
                        {property.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-[#EFECE6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      {/* Clean Unboxed Metadata */}
                      <div className="flex items-center gap-3 text-xs text-[#54565C] font-mono tabular-nums">
                        <span>{property.bedrooms} Beds</span>
                        <span aria-hidden="true" className="text-[#B3B1A9]">·</span>
                        <span>{property.bathrooms} Baths</span>
                        <span aria-hidden="true" className="text-[#B3B1A9]">·</span>
                        <span>{property.sqft.toLocaleString()} sq ft</span>
                        <span aria-hidden="true" className="text-[#B3B1A9]">·</span>
                        <span>Built {property.yearBuilt}</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleSave(property.id);
                          }}
                          className={`p-2 rounded-lg border transition-colors ${
                            isSaved
                              ? 'bg-[#17181C] text-white border-[#17181C]'
                              : 'border-[#E2DFD7] text-[#54565C] hover:bg-[#FAF9F5]'
                          }`}
                          aria-label={isSaved ? 'Remove from saved' : 'Save residence'}
                        >
                          <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onScheduleTour(property);
                          }}
                          className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#17181C] rounded-lg hover:bg-[#2C2E35] transition-colors"
                        >
                          Schedule Tour
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Enclave Interactive Map View */}
        {viewMode === 'map' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white rounded-2xl border border-[#E2DFD7] p-6 shadow-xs overflow-hidden">
            {/* Left Property List (5 cols) */}
            <div className="lg:col-span-5 space-y-3 max-h-[600px] overflow-y-auto pr-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#826E4B] mb-2">
                Enclave Residences ({filteredProperties.length})
              </div>
              {filteredProperties.map((prop) => {
                const isSelected = selectedMapPropertyId === prop.id;
                return (
                  <div
                    key={prop.id}
                    onClick={() => setSelectedMapPropertyId(prop.id)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer flex gap-3.5 ${
                      isSelected
                        ? 'border-[#17181C] bg-[#FAF8F3] shadow-xs'
                        : 'border-[#ECE9E1] hover:border-[#D0CDC4] bg-white'
                    }`}
                  >
                    <img
                      src={prop.featuredImage}
                      alt={prop.title}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 rounded-lg object-cover bg-[#EFECE6] shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="text-xs text-[#73757D] flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#826E4B]" />
                          <span>{prop.city}, {prop.state}</span>
                        </div>
                        <h4 className="text-sm font-semibold text-[#17181C] truncate">
                          {prop.title}
                        </h4>
                        <div className="text-sm font-serif font-bold text-[#17181C] font-mono tabular-nums">
                          {prop.formattedPrice}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 pt-1 text-[11px] font-mono text-[#61636C]">
                        <span>{prop.bedrooms}B / {prop.bathrooms}Ba</span>
                        <span>·</span>
                        <span>{prop.sqft.toLocaleString()} sq ft</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Map Canvas (7 cols) */}
            <div className="lg:col-span-7 bg-[#1C1E24] rounded-xl overflow-hidden relative min-h-[480px] p-6 flex flex-col justify-between border border-[#2D3039]">
              {/* Map background grid pattern */}
              <div
                className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 1px 1px, #C29B38 1px, transparent 0)',
                  backgroundSize: '24px 24px'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-black/60 pointer-events-none" />

              {/* Map Header */}
              <div className="relative z-10 flex items-center justify-between text-white">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-widest text-[#C29B38] font-mono">
                    Global Portfolio Enclaves
                  </div>
                  <div className="text-lg font-serif">
                    Wilowin Geographic Distribution
                  </div>
                </div>
                <div className="text-xs font-mono text-[#9B9DA6] bg-black/40 px-2.5 py-1 rounded-sm border border-white/10">
                  WGS-84 Coordinates
                </div>
              </div>

              {/* Interactive Enclave Markers */}
              <div className="relative z-10 my-auto py-8 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {filteredProperties.map((prop) => {
                  const isSelected = selectedMapPropertyId === prop.id;
                  return (
                    <button
                      key={prop.id}
                      type="button"
                      onClick={() => setSelectedMapPropertyId(prop.id)}
                      className={`text-left p-3 rounded-lg backdrop-blur-md transition-all border ${
                        isSelected
                          ? 'bg-[#FAF9F5] text-[#17181C] border-white shadow-lg scale-102'
                          : 'bg-[#252832]/85 text-white border-white/10 hover:border-white/30'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-[11px] font-mono">
                        <MapPin
                          className={`w-3.5 h-3.5 ${
                            isSelected ? 'text-[#826E4B]' : 'text-[#C29B38]'
                          }`}
                        />
                        <span className="font-semibold truncate">{prop.city}</span>
                      </div>
                      <div className="text-xs font-serif font-bold mt-1 font-mono tabular-nums truncate">
                        {prop.formattedPrice}
                      </div>
                      <div className="text-[10px] opacity-75 truncate mt-0.5">
                        {prop.title.split(' ')[1] || prop.title}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Property Quick Footer in Map */}
              {(() => {
                const selectedMapProperty =
                  filteredProperties.find((p) => p.id === selectedMapPropertyId) ||
                  filteredProperties[0];
                if (!selectedMapProperty) return null;
                return (
                  <div className="relative z-10 bg-white/95 backdrop-blur-md rounded-lg p-4 border border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[#17181C]">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#826E4B]">
                        {selectedMapProperty.city} · {selectedMapProperty.neighborhood}
                      </div>
                      <div className="text-sm font-serif font-bold text-[#17181C]">
                        {selectedMapProperty.title} ({selectedMapProperty.formattedPrice})
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onSelectProperty(selectedMapProperty)}
                        className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#17181C] rounded-md hover:bg-[#2C2E35] transition-colors"
                      >
                        Full Details
                      </button>
                      <button
                        type="button"
                        onClick={() => onScheduleTour(selectedMapProperty)}
                        className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#17181C] bg-[#FAF9F5] border border-[#17181C] rounded-md hover:bg-[#17181C] hover:text-white transition-colors"
                      >
                        Tour
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

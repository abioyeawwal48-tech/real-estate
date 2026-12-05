import React, { useState, useMemo } from 'react';
import { Search, Sparkles, MessageSquare, ArrowRight, Eye, Check, X, Info } from 'lucide-react';
import { Product, ProductCategory } from '../types/fashion';

interface ProductCatalogProps {
  products: Product[];
  onOpenEnquiry: (targetItem?: string, enquiryType?: string) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({ products, onOpenEnquiry }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const categories: ProductCategory[] = [
    'All',
    'African & Ankara Fabrics',
    'Lace & Occasion Fabrics',
    'Ready-to-Wear Clothing',
    'Traditional & Cultural Outfits',
    'Corporate & Casual Wear',
    'Bespoke & Custom-Made',
    'Fashion Accessories'
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesCategory = item.category.toLowerCase().includes(query);
        const matchesMaterial = item.material.toLowerCase().includes(query);
        if (!matchesName && !matchesDesc && !matchesCategory && !matchesMaterial) {
          return false;
        }
      }
      return true;
    });
  }, [products, selectedCategory, searchQuery]);

  return (
    <section id="collections" className="py-16 lg:py-24 bg-[#FBF9F5] text-[#17181C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8B6B2B] mb-2">
              Featured Fabrics & Ready Garments
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#121212]">
              Curated Collections & Textiles
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#555555] max-w-xl font-light">
              Explore authentic African prints, bespoke evening wear, luxury lace, and contemporary tailored silhouettes. All items are available for direct order or custom tailoring.
            </p>
          </div>

          {/* Sample Catalog Disclaimer Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EFECE6] border border-[#DDD9CE] text-[11px] text-[#555555] self-start md:self-auto">
            <Info className="w-3.5 h-3.5 text-[#8B6B2B]" />
            <span>Sample Catalog Items · Customizable by Owner</span>
          </div>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="space-y-4 mb-8">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#121212] text-white shadow-xs'
                      : 'bg-[#EDEAE1] text-[#4A4A4A] hover:bg-[#E2DFD4] hover:text-[#121212]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Bar */}
          <div className="relative max-w-md">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fabrics, Ankara, lace, gowns, suits..."
              className="w-full text-xs sm:text-sm bg-white border border-[#DDD9CE] rounded-lg pl-9 pr-8 py-2.5 text-[#121212] placeholder-[#888888] focus:outline-hidden focus:border-[#121212]"
            />
            <Search className="w-4 h-4 text-[#888888] absolute left-3 top-1/2 -translate-y-1/2" />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#888888] hover:text-[#121212]"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Counter */}
        <div className="flex items-center justify-between text-xs text-[#666666] mb-6">
          <span>
            Showing <strong className="text-[#121212]">{filteredProducts.length}</strong> items in collection
          </span>
          {(selectedCategory !== 'All' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="text-[#8B6B2B] hover:underline font-medium"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-xl border border-[#E5E2D9] overflow-hidden flex flex-col justify-between hover:border-[#121212] transition-all duration-300 shadow-xs hover:shadow-md"
            >
              <div>
                {/* Visual Image Frame */}
                <div className="relative aspect-4/3 bg-[#EDEAE1] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-wider text-white bg-black/65 px-2.5 py-1 rounded-sm backdrop-blur-xs">
                    {product.category}
                  </div>

                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(product)}
                    className="absolute top-3 right-3 p-2 rounded-full bg-white/85 text-[#121212] hover:bg-white hover:text-black opacity-0 group-hover:opacity-100 transition-opacity shadow-xs"
                    title="Quick Details"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Content info */}
                <div className="p-5">
                  <div className="text-xs text-[#8B6B2B] font-semibold uppercase tracking-wider mb-1">
                    {product.material}
                  </div>

                  <h3 className="text-base font-serif font-bold text-[#121212] group-hover:text-[#8B6B2B] transition-colors mb-1.5">
                    {product.name}
                  </h3>

                  <p className="text-xs text-[#555555] line-clamp-2 font-light leading-relaxed mb-3">
                    {product.description}
                  </p>

                  <div className="text-xs font-mono font-semibold text-[#121212] bg-[#FAF8F3] border border-[#EAE6DC] px-2.5 py-1.5 rounded-md inline-block">
                    {product.priceGuide}
                  </div>
                </div>
              </div>

              {/* Action buttons footer */}
              <div className="p-5 pt-0">
                <div className="pt-3.5 border-t border-[#F0ECE1] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(product)}
                    className="text-xs font-semibold text-[#121212] hover:text-[#8B6B2B] flex items-center gap-1"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenEnquiry(
                        product.name,
                        product.category.includes('Fabric') ? 'Fabric Purchase' : 'Ready-to-Wear Clothing'
                      )
                    }
                    className="px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-[#121212] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors flex items-center gap-1.5"
                  >
                    <MessageSquare className="w-3 h-3" />
                    <span>Make an Enquiry</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty Search State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16 bg-white rounded-xl border border-[#E5E2D9] max-w-lg mx-auto">
            <Search className="w-8 h-8 text-[#A0A0A0] mx-auto mb-3" />
            <h3 className="text-lg font-serif font-bold text-[#121212]">No matching fabrics or outfits</h3>
            <p className="text-xs text-[#666666] mt-1 max-w-xs mx-auto">
              We carry custom orders and specialty fabrics that may not be displayed online.
            </p>
            <button
              type="button"
              onClick={() => onOpenEnquiry('Specialty Fabric Enquiry', 'Fabric Purchase')}
              className="mt-5 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#121212] rounded-lg"
            >
              Ask About Custom Fabrics
            </button>
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div
            className="bg-[#FBF9F5] rounded-2xl border border-[#DDD9CE] max-w-2xl w-full overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-5 border-b border-[#E5E2D9] bg-white">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8B6B2B]">
                  {quickViewProduct.category}
                </span>
                <h3 className="text-lg font-serif font-bold text-[#121212]">
                  {quickViewProduct.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setQuickViewProduct(null)}
                className="p-1.5 rounded-lg text-[#666666] hover:text-[#121212] hover:bg-[#EFECE6]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="relative aspect-16/10 rounded-xl overflow-hidden bg-[#EDEAE1] border border-[#DDD9CE]">
                <img
                  src={quickViewProduct.image}
                  alt={quickViewProduct.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#8B6B2B] mb-1">
                  Material & Composition
                </div>
                <div className="text-sm font-medium text-[#121212]">
                  {quickViewProduct.material}
                </div>
                <p className="mt-2 text-xs text-[#555555] leading-relaxed">
                  {quickViewProduct.description}
                </p>
              </div>

              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#121212] mb-2">
                  Recommended Suitability
                </div>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.suitability.map((item, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 text-xs bg-white border border-[#E0DCD3] rounded-md text-[#4A4A4A]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-white rounded-xl border border-[#E5E2D9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] text-[#666666] uppercase font-semibold">Pricing Guide</div>
                  <div className="text-sm font-serif font-bold text-[#121212] font-mono">
                    {quickViewProduct.priceGuide}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const item = quickViewProduct;
                    setQuickViewProduct(null);
                    onOpenEnquiry(
                      item.name,
                      item.category.includes('Fabric') ? 'Fabric Purchase' : 'Ready-to-Wear Clothing'
                    );
                  }}
                  className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#121212] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors whitespace-nowrap"
                >
                  Make an Enquiry on this Item
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

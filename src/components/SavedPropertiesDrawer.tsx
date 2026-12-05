import React, { useState } from 'react';
import { X, Trash2, ArrowUpRight, Scale, Bookmark, Bed, Bath, Maximize2 } from 'lucide-react';
import { Property } from '../types/property';

interface SavedPropertiesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedProperties: Property[];
  onRemoveSaved: (id: string) => void;
  onClearAll: () => void;
  onSelectProperty: (property: Property) => void;
  onScheduleTour: (property: Property) => void;
}

export const SavedPropertiesDrawer: React.FC<SavedPropertiesDrawerProps> = ({
  isOpen,
  onClose,
  savedProperties,
  onRemoveSaved,
  onClearAll,
  onSelectProperty,
  onScheduleTour
}) => {
  const [comparing, setComparing] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div
        className="w-full max-w-xl bg-[#FAF9F5] h-full shadow-2xl border-l border-[#E2DFD7] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-6 border-b border-[#E7E5DF] flex items-center justify-between bg-[#FAF9F5]">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#826E4B]">
              Private Portfolio
            </div>
            <h3 className="text-xl font-serif font-bold text-[#17181C]">
              Saved Residences ({savedProperties.length})
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {savedProperties.length >= 2 && (
              <button
                type="button"
                onClick={() => setComparing(!comparing)}
                className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-md border flex items-center gap-1.5 transition-colors ${
                  comparing
                    ? 'bg-[#17181C] text-white border-[#17181C]'
                    : 'bg-white text-[#17181C] border-[#E2DFD7] hover:bg-[#FAF9F5]'
                }`}
              >
                <Scale className="w-3.5 h-3.5" />
                {comparing ? 'List View' : 'Compare'}
              </button>
            )}

            {savedProperties.length > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                className="p-2 text-xs text-[#787A82] hover:text-red-700 hover:bg-white rounded-lg transition-colors"
                title="Clear All Saved"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg bg-[#EAE7DF] text-[#17181C] hover:bg-[#DCD8CF] transition-colors ml-1"
              aria-label="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {savedProperties.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8">
              <div className="w-12 h-12 rounded-full bg-[#EDEAE3] flex items-center justify-center text-[#989AA2] mb-3">
                <Bookmark className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-serif text-[#17181C]">No Saved Residences</h4>
              <p className="mt-1 text-xs text-[#61636C] max-w-xs">
                Tap the bookmark icon on any Wilowin residence in the catalog to save and compare acquisitions.
              </p>
            </div>
          ) : comparing ? (
            /* Comparison Table Matrix */
            <div className="space-y-6">
              <div className="text-xs text-[#73757D] font-mono">
                Comparative analysis of {savedProperties.length} residences:
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs font-mono text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E2DFD7]">
                      <th className="py-2 pr-4 font-sans uppercase font-semibold text-[#8E9097] text-[10px]">Metric</th>
                      {savedProperties.map((p) => (
                        <th key={p.id} className="py-2 px-3 font-serif font-bold text-[#17181C] text-sm">
                          {p.title.split(' ')[1] || p.title}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECE9E1]">
                    <tr>
                      <td className="py-2.5 pr-4 text-[#73757D] font-sans">Price</td>
                      {savedProperties.map((p) => (
                        <td key={p.id} className="py-2.5 px-3 font-bold text-[#17181C] tabular-nums">
                          {p.formattedPrice}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-4 text-[#73757D] font-sans">Price / Sq Ft</td>
                      {savedProperties.map((p) => (
                        <td key={p.id} className="py-2.5 px-3 tabular-nums">
                          ${Math.round(p.price / p.sqft).toLocaleString()}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-4 text-[#73757D] font-sans">Living Area</td>
                      {savedProperties.map((p) => (
                        <td key={p.id} className="py-2.5 px-3 tabular-nums">
                          {p.sqft.toLocaleString()} sq ft
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-4 text-[#73757D] font-sans">Suites / Baths</td>
                      {savedProperties.map((p) => (
                        <td key={p.id} className="py-2.5 px-3 tabular-nums">
                          {p.bedrooms}B / {p.bathrooms}Ba
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-4 text-[#73757D] font-sans">Location</td>
                      {savedProperties.map((p) => (
                        <td key={p.id} className="py-2.5 px-3">
                          {p.city}, {p.state}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-4 text-[#73757D] font-sans">Year Built</td>
                      {savedProperties.map((p) => (
                        <td key={p.id} className="py-2.5 px-3 tabular-nums">
                          {p.yearBuilt}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            /* Saved Cards List */
            <div className="space-y-4">
              {savedProperties.map((property) => (
                <div
                  key={property.id}
                  className="bg-white rounded-xl border border-[#E2DFD7] p-3.5 flex gap-4 hover:border-[#17181C] transition-colors"
                >
                  <img
                    src={property.featuredImage}
                    alt={property.title}
                    referrerPolicy="no-referrer"
                    className="w-24 h-24 rounded-lg object-cover bg-[#EFECE6] shrink-0"
                  />

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h5
                          onClick={() => {
                            onClose();
                            onSelectProperty(property);
                          }}
                          className="text-sm font-semibold text-[#17181C] truncate hover:text-[#826E4B] cursor-pointer"
                        >
                          {property.title}
                        </h5>
                        <button
                          type="button"
                          onClick={() => onRemoveSaved(property.id)}
                          className="text-[#989AA2] hover:text-red-700 p-1"
                          title="Remove from saved"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-base font-serif font-bold text-[#17181C] font-mono tabular-nums mt-0.5">
                        {property.formattedPrice}
                      </div>

                      <div className="text-[11px] text-[#73757D]">
                        {property.city}, {property.state}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EFECE6] mt-2">
                      <div className="text-[11px] font-mono tabular-nums text-[#61636C]">
                        {property.bedrooms} Beds · {property.bathrooms} Baths · {property.sqft.toLocaleString()} sq ft
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onScheduleTour(property);
                        }}
                        className="text-[11px] font-semibold uppercase tracking-wider text-[#17181C] hover:underline shrink-0"
                      >
                        Tour
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {savedProperties.length > 0 && (
          <div className="p-6 border-t border-[#E7E5DF] bg-[#FAF9F5]">
            <button
              type="button"
              onClick={() => {
                onClose();
                onScheduleTour(savedProperties[0]);
              }}
              className="w-full py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#17181C] rounded-lg hover:bg-[#2C2E35] transition-colors text-center"
            >
              Request Portfolio Tour for Saved ({savedProperties.length})
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

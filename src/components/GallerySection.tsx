import { useState, useEffect } from 'react';
import { X, Expand } from 'lucide-react';
import { SolarImage } from './SolarImage';
import { GALLERY_ITEMS, type GalleryItem } from '../lib/constants';

const CATEGORIES = [
  'All',
  'Residential',
  'Commercial',
  'Industrial',
  'On-Grid',
  'Installation Process',
] as const;

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!activePhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhoto(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [activePhoto]);

  const filtered =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="projects" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-wide text-[#14532D]">
              Installation Showcase
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#1F2937] [text-wrap:balance]">
              Our Solar Installation Projects
            </h2>
            <p className="mt-3 text-base leading-relaxed text-gray-600">
              Explore representative rooftop solar configurations across residential homes,
              commercial buildings, industrial sheds, and installation quality checks.
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F0FDF4] p-1 border border-emerald-950/10"
            role="tablist"
            aria-label="Filter solar projects by category"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-md px-3.5 py-2 text-xs sm:text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#14532D] text-white'
                    : 'text-[#1F2937] hover:text-[#14532D]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActivePhoto(item)}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-emerald-950/10 bg-white text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-emerald-950/5">
                <SolarImage
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  fallbackTitle={item.title}
                />
                <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#14532D] opacity-0 transition-opacity group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              <div className="p-5">
                <p className="text-xs font-medium text-[#14532D]">{item.category}</p>
                <h3 className="mt-1 font-display text-base font-semibold text-[#1F2937]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-gray-500">{item.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative max-h-[72vh] overflow-hidden bg-[#052e16]">
              <SolarImage
                src={activePhoto.image}
                alt={activePhoto.alt}
                className="w-full h-full max-h-[72vh] object-contain"
                fallbackTitle={activePhoto.title}
              />
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close image preview"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1F2937] hover:bg-gray-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-xs font-semibold text-[#14532D]">{activePhoto.category}</p>
              <h3 className="mt-1 font-display text-xl font-semibold text-[#1F2937]">
                {activePhoto.title}
              </h3>
              <p className="mt-1 text-sm text-gray-600">{activePhoto.subtitle}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

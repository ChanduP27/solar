import { useEffect } from 'react';
import { X, CheckCircle2, MessageCircle } from 'lucide-react';
import { SolarImage } from './SolarImage';
import type { ServiceItem } from '../lib/constants';
import { buildWhatsAppUrl } from '../lib/validation';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  whatsappNumber: string;
  onClose: () => void;
  onRequestQuote: (service: ServiceItem) => void;
}

export function ServiceDetailModal({
  service,
  whatsappNumber,
  onClose,
  onRequestQuote,
}: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [service, onClose]);

  if (!service) return null;

  const waUrl = buildWhatsAppUrl(
    whatsappNumber,
    `Hello SHRI SANWARIYA SOLAR SOLUTION, I am interested in ${service.title} in Indore. Please share more details.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-60 sm:h-72 w-full overflow-hidden">
          <SolarImage
            src={service.image}
            alt={service.alt}
            className="h-full w-full object-cover"
            fallbackTitle={service.title}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#1F2937] hover:bg-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-xs font-semibold text-[#14532D]">
            {service.number}. Service Overview
          </p>
          <h3
            id="service-modal-title"
            className="mt-1.5 font-display text-2xl font-bold text-[#1F2937]"
          >
            {service.title}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-gray-600">{service.fullDesc}</p>

          <div className="mt-6">
            <h4 className="text-sm font-semibold text-[#1F2937]">Key Capabilities</h4>
            <ul className="mt-3 space-y-2.5 text-sm text-gray-700">
              {service.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#22C55E] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-5 text-sm text-gray-600">
            <span className="font-semibold text-[#1F2937]">Ideal for:</span> {service.idealFor}
          </p>

          <div className="mt-7 flex flex-col sm:flex-row gap-3 pt-5 border-t border-emerald-950/10">
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestQuote(service);
              }}
              className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-lg bg-[#14532D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] transition-colors cursor-pointer"
            >
              Get Free Quote
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#22C55E] px-6 py-2.5 text-sm font-semibold text-[#052e16] hover:bg-[#16a34a] hover:text-white transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

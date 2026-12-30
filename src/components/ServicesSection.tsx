import { ArrowUpRight } from 'lucide-react';
import { SolarImage } from './SolarImage';
import { SERVICES, type ServiceItem } from '../lib/constants';

interface ServicesSectionProps {
  onLearnMore: (service: ServiceItem) => void;
  onGetQuote: (service: ServiceItem) => void;
}

export function ServicesSection({ onLearnMore, onGetQuote }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-[#F0FDF4] py-20 lg:py-24 border-y border-emerald-950/5">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-wide text-[#14532D]">
              Our Services
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#1F2937] [text-wrap:balance]">
              Our Solar Installation Services
            </h2>
            <p className="mt-3 text-base leading-relaxed text-gray-600">
              End-to-end rooftop solar panel installation, consultation, and maintenance tailored
              to residential and commercial properties in Indore.
            </p>
          </div>
          <p className="text-sm text-gray-600 whitespace-nowrap">
            Consultation · Installation · Support
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-emerald-950/10 bg-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-emerald-950/5">
                <SolarImage
                  src={service.image}
                  alt={service.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  fallbackTitle={service.title}
                />
              </div>

              <div className="flex flex-1 flex-col p-7">
                <div className="text-xs font-semibold text-[#14532D] tabular-nums">
                  {service.number}. {service.propertyType} Solar Solution
                </div>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-[#1F2937]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-gray-600 flex-1">
                  {service.shortDesc}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3 pt-5 border-t border-emerald-950/8">
                  <button
                    type="button"
                    onClick={() => onGetQuote(service)}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#14532D] px-5 py-2 text-sm font-semibold text-white hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Get Quote
                  </button>
                  <button
                    type="button"
                    onClick={() => onLearnMore(service)}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-emerald-950/15 bg-white px-5 py-2 text-sm font-semibold text-[#14532D] hover:bg-[#F0FDF4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Learn More
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Home, Building2, Factory, CheckCircle2, ArrowRight } from 'lucide-react';
import { SolarImage } from './SolarImage';
import { IMAGES } from '../lib/constants';

interface SegmentsSectionProps {
  onResidentialQuote: () => void;
  onCommercialQuote: () => void;
}

export function SegmentsSection({
  onResidentialQuote,
  onCommercialQuote,
}: SegmentsSectionProps) {
  return (
    <>
      {/* Dedicated Residential Solar Section */}
      <section id="residential" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#14532D]">
                <Home className="h-4 w-4 text-[#22C55E]" />
                Residential Rooftop Solar
              </div>
              <h2 className="mt-2.5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#1F2937] [text-wrap:balance]">
                Make Your Home Solar Powered
              </h2>
              <p className="mt-4 text-base leading-relaxed text-gray-600">
                Switch to solar energy and make your home more energy-efficient with professionally
                installed rooftop solar systems tailored to your terrace space and daily usage.
              </p>

              <ul className="mt-6 space-y-3 text-[15px] text-[#1F2937]">
                {[
                  'Custom panel placement designed around overhead tanks and parapet shade',
                  'Durable structures suited for Indore summer heat and monsoon winds',
                  'Clean electrical routing that respects your home aesthetics',
                  'Free initial consultation to review your monthly electricity bill',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#22C55E] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onResidentialQuote}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#14532D] px-6 py-3 text-[15px] font-semibold text-white hover:bg-[#166534] transition-colors cursor-pointer"
                >
                  Get Residential Solar Quote
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
              <div className="sm:col-span-2 overflow-hidden rounded-2xl aspect-[16/10] bg-emerald-950/5">
                <SolarImage
                  src={IMAGES.hero}
                  alt="Modern Indian home powered by sleek rooftop solar panels"
                  className="h-full w-full object-cover"
                  fallbackTitle="Residential Rooftop Solar"
                />
              </div>
              <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-emerald-950/5">
                <SolarImage
                  src={IMAGES.residential}
                  alt="Independent house terrace with neat angled solar panel array"
                  className="h-full w-full object-cover"
                  fallbackTitle="Terrace Solar Installation"
                />
              </div>
              <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-emerald-950/5">
                <SolarImage
                  src={IMAGES.ongrid}
                  alt="On-grid solar inverter and neat conduit installation on home exterior wall"
                  className="h-full w-full object-cover"
                  fallbackTitle="On-Grid Inverter Setup"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Commercial & Industrial Solar Section */}
      <section
        id="commercial"
        className="bg-[#14532D] py-20 lg:py-24 text-white"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6 order-2 lg:order-1 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
              <div className="sm:col-span-2 overflow-hidden rounded-2xl aspect-[16/10] bg-white/10">
                <SolarImage
                  src={IMAGES.industrial}
                  alt="Expansive factory shed covered with industrial solar photovoltaic panels"
                  className="h-full w-full object-cover"
                  fallbackTitle="Industrial Factory Solar"
                />
              </div>
              <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-white/10">
                <SolarImage
                  src={IMAGES.commercial}
                  alt="Commercial office building rooftop with symmetrical solar arrays"
                  className="h-full w-full object-cover"
                  fallbackTitle="Commercial Building Solar"
                />
              </div>
              <div className="flex flex-col justify-between rounded-2xl bg-white/10 border border-white/15 p-6">
                <div className="flex items-center gap-2 text-[#FACC15]">
                  <Factory className="h-5 w-5" />
                  <span className="text-sm font-semibold">Built for High Daytime Load</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-emerald-50/90">
                  Shops, offices, clinics, warehouses, and factories run heaviest during sunlit
                  hours—making rooftop solar a strong operational fit.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#FACC15]">
                <Building2 className="h-4 w-4" />
                Commercial &amp; Industrial Solar
              </div>
              <h2 className="mt-2.5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-white [text-wrap:balance]">
                Reduce Business Electricity Expenses with Solar
              </h2>
              <p className="mt-4 text-base leading-relaxed text-emerald-50/90">
                From shops and offices to factories and commercial buildings, we provide solar
                installation solutions to help businesses manage their electricity expenses.
              </p>

              <ul className="mt-6 space-y-3 text-[15px] text-emerald-50/95">
                {[
                  'Tailored assessment for RCC commercial roofs and metal factory sheds',
                  'System sizing aligned with sanctioned load and operating hours',
                  'Structured installation planning to minimize workplace disruption',
                  'Long-term support and maintenance guidance for commercial plants',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#FACC15] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onCommercialQuote}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#FACC15] px-6 py-3 text-[15px] font-semibold text-[#052e16] hover:bg-[#eab308] transition-colors cursor-pointer"
                >
                  Get Commercial Solar Quote
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import { ArrowRight, MessageCircle, Sun, Building2, Wrench } from 'lucide-react';
import { SolarImage } from './SolarImage';
import { BRAND, IMAGES } from '../lib/constants';
import { buildWhatsAppUrl } from '../lib/validation';

interface HeroProps {
  whatsappNumber: string;
  onGetQuote: () => void;
}

export function Hero({ whatsappNumber, onGetQuote }: HeroProps) {
  const expertUrl = buildWhatsAppUrl(
    whatsappNumber,
    'Hello SHRI SANWARIYA SOLAR SOLUTION, I would like to talk to a solar expert about rooftop solar installation in Indore.'
  );

  return (
    <section
      id="home"
      className="relative w-full min-h-[600px] lg:min-h-[680px] flex items-center overflow-hidden bg-[#052e16]"
    >
      {/* Full-width background photography */}
      <div className="absolute inset-0">
        <SolarImage
          src={IMAGES.hero}
          alt="Contemporary Indian home with sleek rooftop monocrystalline solar panels in bright morning sunlight"
          loading="eager"
          className="h-full w-full object-cover object-center"
          fallbackTitle={BRAND.name}
        />
        {/* Measured scrim ensuring >= 4.5:1 contrast across all luminance frames */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#052e16]/90 via-[#14532D]/75 to-[#052e16]/35"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
        <div className="max-w-2xl">
          <p className="mb-4 text-[13px] font-semibold tracking-wider text-[#FACC15]">
            {BRAND.location}
          </p>

          <h1 className="font-display text-[clamp(2.25rem,4.6vw,3.85rem)] font-bold leading-[1.1] tracking-tight text-white [text-wrap:balance]">
            Power Your Future with Smart Solar Energy
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-emerald-50/95 max-w-xl">
            Reduce your electricity expenses and switch to clean, reliable solar energy with{' '}
            <span className="font-semibold text-white">{BRAND.name}</span>.
          </p>

          <p className="mt-3 text-sm sm:text-[15px] font-medium text-emerald-100/85">
            Professional Residential &amp; Commercial Solar Installation Services in Indore.
          </p>

          {/* CTA Group */}
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
            <button
              type="button"
              onClick={onGetQuote}
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg bg-[#FACC15] px-7 py-3 text-[15px] font-semibold text-[#052e16] hover:bg-[#eab308] active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
            >
              Get Free Solar Quote
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href={expertUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg border border-white/35 bg-white/10 backdrop-blur-sm px-6 py-3 text-[15px] font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MessageCircle className="h-4 w-4 text-[#22C55E]" />
              Talk to Our Solar Expert
            </a>
          </div>

          {/* Trust highlights — clean unboxed typography */}
          <div className="mt-10 pt-6 border-t border-white/20 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-emerald-50/95">
            <span className="inline-flex items-center gap-2">
              <Sun className="h-4 w-4 text-[#FACC15] shrink-0" />
              Residential Solar Solutions
            </span>
            <span className="inline-flex items-center gap-2">
              <Building2 className="h-4 w-4 text-[#FACC15] shrink-0" />
              Commercial Solar Solutions
            </span>
            <span className="inline-flex items-center gap-2">
              <Wrench className="h-4 w-4 text-[#FACC15] shrink-0" />
              Professional Installation
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

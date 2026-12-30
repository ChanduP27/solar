import { Zap, Leaf, ShieldCheck, SunMedium, CheckCircle2 } from 'lucide-react';
import { SolarImage } from './SolarImage';
import { BRAND, IMAGES } from '../lib/constants';

const BENEFITS = [
  {
    icon: Zap,
    title: 'Electricity Bill Savings',
    description:
      'Reduce your dependence on grid electricity and save on electricity expenses with daytime solar generation.',
  },
  {
    icon: Leaf,
    title: 'Clean Energy',
    description:
      'Generate electricity directly from sunlight and support a cleaner, greener environment across Indore.',
  },
  {
    icon: ShieldCheck,
    title: 'Long-Term Benefits',
    description:
      'Invest in a professionally engineered rooftop solar system designed for long-term energy generation.',
  },
  {
    icon: SunMedium,
    title: 'Energy Independence',
    description:
      'Generate your own electricity right on your rooftop and lower reliance on conventional energy sources.',
  },
];

export function WhySolar() {
  return (
    <section id="about" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Benefit Cards */}
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold tracking-wide text-[#14532D]">
            Why Choose Solar Energy
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#1F2937] [text-wrap:balance]">
            Practical Clean Power Built for Indore Homes &amp; Businesses
          </h2>
          <p className="mt-3 text-base leading-relaxed text-gray-600">
            Sunlight is abundant in Madhya Pradesh. Harnessing your idle rooftop area helps manage
            electricity bills while contributing to sustainable local energy generation.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-emerald-950/10 bg-[#F0FDF4]/60 p-7 transition-colors hover:bg-[#F0FDF4]"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#14532D] text-[#FACC15]">
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-[#1F2937]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* About Us editorial split */}
        <div className="mt-20 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 overflow-hidden rounded-2xl min-h-[320px]">
            <SolarImage
              src={IMAGES.team}
              alt="Solar engineers inspecting newly mounted rooftop solar panels during afternoon golden hour"
              className="h-full w-full object-cover object-center"
              fallbackTitle="Professional Solar Installation Team"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[13px] font-semibold tracking-wide text-[#14532D]">
              About {BRAND.shortName}
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.6rem,2.6vw,2.25rem)] font-bold leading-tight tracking-tight text-[#1F2937] [text-wrap:balance]">
              Straightforward Solar Guidance from Consultation to Maintenance
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-600">
              {BRAND.name} serves homeowners, shopkeepers, office managers, and industrial owners
              across {BRAND.location}. Every property has a different roof layout, electricity
              tariff, and load requirement—so we focus on honest site assessments, tidy
              installation work, and dependable post-installation support.
            </p>

            <ul className="mt-6 space-y-3 text-[15px] text-[#1F2937]">
              {[
                'Residential, commercial, industrial, and on-grid rooftop systems',
                'Clear proposal walkthrough before installation begins',
                'Safety-focused mounting, wiring, earthing, and inverter placement',
                'Ongoing solar system consultation, maintenance, and support',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#22C55E] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

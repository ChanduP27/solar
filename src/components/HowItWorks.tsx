import { MessageSquareText, MapPin, FileText, Wrench } from 'lucide-react';
import { PROCESS_STEPS } from '../lib/constants';

const STEP_ICONS = [MessageSquareText, MapPin, FileText, Wrench];

export function HowItWorks() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold tracking-wide text-[#14532D]">How It Works</p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#1F2937] [text-wrap:balance]">
            Four Simple Steps to Switch to Solar
          </h2>
          <p className="mt-3 text-base leading-relaxed text-gray-600">
            A clear, transparent process from your first enquiry to rooftop installation.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx];
            return (
              <div
                key={item.step}
                className="relative flex flex-col rounded-2xl border border-emerald-950/10 bg-[#F0FDF4]/50 p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white border border-emerald-950/10 text-[#14532D]">
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </div>
                  <span className="font-display text-2xl font-bold text-[#14532D]/25 tabular-nums">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-lg font-semibold text-[#1F2937]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

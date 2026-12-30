import { useMemo, useState } from 'react';
import { Calculator, ArrowRight, Info } from 'lucide-react';
import type { PropertyType } from '../lib/validation';

interface SolarCalculatorProps {
  onRequestPersonalizedQuote: (data: {
    propertyType: PropertyType;
    monthlyBill: string;
    requiredCapacity: string;
  }) => void;
}

export function SolarCalculator({ onRequestPersonalizedQuote }: SolarCalculatorProps) {
  const [segment, setSegment] = useState<'Residential' | 'Commercial'>('Residential');
  const [monthlyBill, setMonthlyBill] = useState<number>(4500);
  const [monthlyUnits, setMonthlyUnits] = useState<number>(560);

  // Illustrative average tariff assumption per segment for interactive syncing only
  const assumedTariff = segment === 'Residential' ? 8 : 10;

  const handleSegmentChange = (next: 'Residential' | 'Commercial') => {
    setSegment(next);
    const nextTariff = next === 'Residential' ? 8 : 10;
    const defaultBill = next === 'Residential' ? Math.min(monthlyBill, 25000) : Math.max(monthlyBill, 12000);
    setMonthlyBill(defaultBill);
    setMonthlyUnits(Math.round(defaultBill / nextTariff));
  };

  const handleBillChange = (value: number) => {
    const safeVal = Math.max(500, Math.min(200000, Number.isFinite(value) ? value : 500));
    setMonthlyBill(safeVal);
    setMonthlyUnits(Math.round(safeVal / assumedTariff));
  };

  const handleUnitsChange = (value: number) => {
    const safeUnits = Math.max(50, Math.min(25000, Number.isFinite(value) ? value : 50));
    setMonthlyUnits(safeUnits);
    setMonthlyBill(Math.round(safeUnits * assumedTariff));
  };

  const estimates = useMemo(() => {
    // Indicative generation baseline for central India (~120 kWh per kW per month average across seasons)
    const indicativeGenPerKwMonth = 120;
    const rawKw = monthlyUnits / indicativeGenPerKwMonth;
    // Round to nearest 0.5 kW, minimum 1 kW
    const capacityKw = Math.max(1, Math.round(rawKw * 2) / 2);
    const monthlyGeneration = Math.round(capacityKw * indicativeGenPerKwMonth);
    const effectiveTariff = monthlyUnits > 0 ? monthlyBill / monthlyUnits : assumedTariff;
    // Cap indicative monthly offset conservatively at 90% of bill to avoid overpromising
    const indicativeMonthlySavings = Math.round(
      Math.min(monthlyGeneration * effectiveTariff, monthlyBill * 0.9)
    );
    const indicativeAnnualSavings = indicativeMonthlySavings * 12;

    return {
      capacityKw,
      monthlyGeneration,
      indicativeMonthlySavings,
      indicativeAnnualSavings,
    };
  }, [monthlyBill, monthlyUnits, assumedTariff]);

  const formatINR = (val: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);

  const handleSubmitEstimate = () => {
    onRequestPersonalizedQuote({
      propertyType: segment === 'Residential' ? 'Home' : 'Office',
      monthlyBill: String(monthlyBill),
      requiredCapacity: `~${estimates.capacityKw} kW (indicative)`,
    });
  };

  return (
    <section
      id="calculator"
      className="bg-[#F0FDF4] py-20 lg:py-24 border-y border-emerald-950/5"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#14532D]">
            <Calculator className="h-4 w-4 text-[#22C55E]" />
            Solar Savings Estimator
          </div>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#1F2937] [text-wrap:balance]">
            Interactive Solar Savings Calculator
          </h2>
          <p className="mt-3 text-base leading-relaxed text-gray-600">
            Explore an indicative rooftop system size and potential electricity offset based on your
            typical monthly bill or unit consumption.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Inputs panel */}
          <div className="lg:col-span-6 rounded-2xl border border-emerald-950/10 bg-white p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-7">
              {/* Property Type Toggle */}
              <div>
                <label className="block text-sm font-semibold text-[#1F2937] mb-3">
                  Property Type
                </label>
                <div
                  className="inline-flex w-full sm:w-auto rounded-lg bg-[#F0FDF4] p-1 border border-emerald-950/10"
                  role="tablist"
                  aria-label="Property Type"
                >
                  {(['Residential', 'Commercial'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      role="tab"
                      aria-selected={segment === type}
                      onClick={() => handleSegmentChange(type)}
                      className={`flex-1 sm:flex-none rounded-md px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        segment === type
                          ? 'bg-[#14532D] text-white'
                          : 'text-[#1F2937] hover:text-[#14532D]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Monthly Bill */}
              <div>
                <div className="flex items-center justify-between gap-4 mb-2.5">
                  <label
                    htmlFor="calc-bill"
                    className="text-sm font-semibold text-[#1F2937]"
                  >
                    Monthly Electricity Bill (₹)
                  </label>
                  <div className="flex items-center rounded-lg border border-emerald-950/15 bg-white px-3 py-1.5">
                    <span className="text-sm text-gray-500 mr-1">₹</span>
                    <input
                      id="calc-bill"
                      type="number"
                      min={500}
                      max={200000}
                      step={500}
                      value={monthlyBill}
                      onChange={(e) => handleBillChange(Number(e.target.value))}
                      className="w-24 text-right text-sm font-semibold text-[#1F2937] tabular-nums focus:outline-none"
                    />
                  </div>
                </div>
                <input
                  type="range"
                  aria-label="Monthly Electricity Bill slider"
                  min={1000}
                  max={segment === 'Residential' ? 30000 : 150000}
                  step={segment === 'Residential' ? 500 : 2500}
                  value={Math.min(monthlyBill, segment === 'Residential' ? 30000 : 150000)}
                  onChange={(e) => handleBillChange(Number(e.target.value))}
                  className="solar-slider w-full"
                />
                <div className="mt-1.5 flex justify-between text-xs text-gray-500 tabular-nums">
                  <span>₹1,000</span>
                  <span>{segment === 'Residential' ? '₹30,000' : '₹1,50,000'}</span>
                </div>
              </div>

              {/* Monthly Units */}
              <div>
                <div className="flex items-center justify-between gap-4 mb-2.5">
                  <label
                    htmlFor="calc-units"
                    className="text-sm font-semibold text-[#1F2937]"
                  >
                    Electricity Consumption (Units / kWh)
                  </label>
                  <div className="flex items-center rounded-lg border border-emerald-950/15 bg-white px-3 py-1.5">
                    <input
                      id="calc-units"
                      type="number"
                      min={50}
                      max={25000}
                      step={10}
                      value={monthlyUnits}
                      onChange={(e) => handleUnitsChange(Number(e.target.value))}
                      className="w-20 text-right text-sm font-semibold text-[#1F2937] tabular-nums focus:outline-none"
                    />
                    <span className="text-xs text-gray-500 ml-1.5">units</span>
                  </div>
                </div>
                <input
                  type="range"
                  aria-label="Monthly Electricity Consumption Units slider"
                  min={100}
                  max={segment === 'Residential' ? 3500 : 15000}
                  step={segment === 'Residential' ? 50 : 250}
                  value={Math.min(monthlyUnits, segment === 'Residential' ? 3500 : 15000)}
                  onChange={(e) => handleUnitsChange(Number(e.target.value))}
                  className="solar-slider w-full"
                />
                <div className="mt-1.5 flex justify-between text-xs text-gray-500 tabular-nums">
                  <span>100 units</span>
                  <span>{segment === 'Residential' ? '3,500 units' : '15,000 units'}</span>
                </div>
              </div>
            </div>

            <p className="mt-6 pt-4 border-t border-emerald-950/8 text-xs text-gray-500">
              Note: Bill and unit fields sync using an illustrative ₹{assumedTariff}/unit reference
              for {segment.toLowerCase()} usage. You may edit either figure directly.
            </p>
          </div>

          {/* Outputs panel */}
          <div className="lg:col-span-6 rounded-2xl bg-[#14532D] p-6 sm:p-8 text-white flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#FACC15]">
                Indicative Calculation Results ({segment})
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="rounded-xl bg-white/10 p-5 border border-white/10">
                  <p className="text-xs text-emerald-100/80">Estimated Solar System Capacity</p>
                  <p className="mt-1.5 font-display text-3xl font-bold text-[#FACC15] tabular-nums">
                    {estimates.capacityKw} kW
                  </p>
                </div>

                <div className="rounded-xl bg-white/10 p-5 border border-white/10">
                  <p className="text-xs text-emerald-100/80">Indicative Monthly Generation</p>
                  <p className="mt-1.5 font-display text-3xl font-bold text-white tabular-nums">
                    {estimates.monthlyGeneration.toLocaleString('en-IN')} kWh
                  </p>
                </div>

                <div className="rounded-xl bg-white/10 p-5 border border-white/10">
                  <p className="text-xs text-emerald-100/80">Estimated Monthly Savings</p>
                  <p className="mt-1.5 font-display text-3xl font-bold text-[#22C55E] tabular-nums">
                    {formatINR(estimates.indicativeMonthlySavings)}
                  </p>
                </div>

                <div className="rounded-xl bg-white/10 p-5 border border-white/10">
                  <p className="text-xs text-emerald-100/80">Estimated Annual Savings</p>
                  <p className="mt-1.5 font-display text-3xl font-bold text-white tabular-nums">
                    {formatINR(estimates.indicativeAnnualSavings)}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-2.5 text-xs leading-relaxed text-emerald-50/85">
                <Info className="h-4 w-4 shrink-0 text-[#FACC15] mt-0.5" />
                <p>
                  These are indicative estimates only. Actual results depend on location, sunlight,
                  system design, tariff, shadow conditions, and applicable regulations.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={handleSubmitEstimate}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-[#FACC15] px-6 py-3 text-[15px] font-semibold text-[#052e16] hover:bg-[#eab308] transition-colors cursor-pointer"
              >
                Get My Personalized Solar Quote
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

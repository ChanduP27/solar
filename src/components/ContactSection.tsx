import { useEffect, useState, type FormEvent } from 'react';
import { collection, doc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send,
} from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { BRAND, type SiteSettingsData } from '../lib/constants';
import {
  PROPERTY_TYPES,
  ENQUIRY_LIMITS,
  sanitizeEnquiry,
  validateEnquiry,
  buildWhatsAppUrl,
  type EnquirySource,
  type PropertyType,
  type ValidationErrors,
} from '../lib/validation';

export interface PrefillEnquiry {
  propertyType?: PropertyType;
  monthlyBill?: string;
  requiredCapacity?: string;
  message?: string;
  source?: EnquirySource;
  nonce: number;
}

interface ContactSectionProps {
  settings: SiteSettingsData;
  prefill: PrefillEnquiry | null;
}

export function ContactSection({ settings, prefill }: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [cityLocation, setCityLocation] = useState('Indore');
  const [propertyType, setPropertyType] = useState<PropertyType>('Home');
  const [monthlyBill, setMonthlyBill] = useState('');
  const [requiredCapacity, setRequiredCapacity] = useState('');
  const [message, setMessage] = useState('');
  const [source, setSource] = useState<EnquirySource>('contact_form');

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.propertyType) setPropertyType(prefill.propertyType);
    if (prefill.monthlyBill) setMonthlyBill(prefill.monthlyBill);
    if (prefill.requiredCapacity) setRequiredCapacity(prefill.requiredCapacity);
    if (prefill.message) setMessage(prefill.message);
    if (prefill.source) setSource(prefill.source);
    setSubmittedRef(null);
    setSubmitError(null);
  }, [prefill]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const raw = {
      fullName,
      mobileNumber,
      cityLocation,
      propertyType,
      monthlyBill,
      requiredCapacity,
      message,
      source,
    };

    const validation = validateEnquiry(raw);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const clean = sanitizeEnquiry(raw);
    const newRef = doc(collection(db, 'enquiries'));

    try {
      await setDoc(newRef, {
        ...clean,
        status: 'new',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSubmittedRef(newRef.id.slice(0, 8).toUpperCase());
      setFullName('');
      setMobileNumber('');
      setCityLocation('Indore');
      setMonthlyBill('');
      setRequiredCapacity('');
      setMessage('');
      setSource('contact_form');
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.CREATE, `enquiries/${newRef.id}`);
      } catch {
        setSubmitError(
          'We could not save your enquiry right now. Please try again or reach out via WhatsApp.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappSummary = [
    `Hello ${BRAND.name}, I would like a free solar quote.`,
    fullName ? `Name: ${fullName}` : '',
    cityLocation ? `Location: ${cityLocation}` : '',
    `Property: ${propertyType}`,
    monthlyBill ? `Monthly Bill: ₹${monthlyBill}` : '',
    requiredCapacity ? `Estimated Capacity: ${requiredCapacity}` : '',
    message ? `Details: ${message}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const waUrl = buildWhatsAppUrl(settings.whatsappNumber, whatsappSummary);

  return (
    <section
      id="contact"
      className="bg-[#F0FDF4] py-20 lg:py-24 border-t border-emerald-950/5"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Contact Information Panel */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-[13px] font-semibold tracking-wide text-[#14532D]">
                Request Free Assessment
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#1F2937] [text-wrap:balance]">
                Let&apos;s Make Your Property Solar Powered!
              </h2>
              <p className="mt-3 text-base leading-relaxed text-gray-600">
                Contact {BRAND.name} for your residential or commercial solar requirements in
                Indore.
              </p>
            </div>

            <div className="space-y-5 rounded-2xl border border-emerald-950/10 bg-white p-7">
              <div>
                <p className="text-xs font-semibold text-gray-500">Business Name</p>
                <p className="mt-1 font-display text-base font-bold text-[#14532D]">
                  {BRAND.name}
                </p>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#22C55E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-gray-500">Location</p>
                  <p className="text-[15px] font-medium text-[#1F2937]">
                    {settings.officeAddress ? `${settings.officeAddress}, ` : ''}
                    {BRAND.location}
                  </p>
                </div>
              </div>

              {settings.phoneNumber && (
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#22C55E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-gray-500">Phone</p>
                    <a
                      href={`tel:${settings.phoneNumber.replace(/\s+/g, '')}`}
                      className="text-[15px] font-semibold text-[#14532D] hover:underline tabular-nums"
                    >
                      {settings.phoneNumber}
                    </a>
                  </div>
                </div>
              )}

              {settings.email && (
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#22C55E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-gray-500">Email</p>
                    <a
                      href={`mailto:${settings.email}`}
                      className="text-[15px] font-medium text-[#14532D] hover:underline break-all"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>
              )}

              {settings.workingHours && (
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-[#22C55E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-gray-500">Hours</p>
                    <p className="text-[15px] font-medium text-[#1F2937]">
                      {settings.workingHours}
                    </p>
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-emerald-950/10 flex flex-col gap-3">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#22C55E] px-5 py-2.5 text-sm font-semibold text-[#052e16] hover:bg-[#16a34a] hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enquire via WhatsApp
                </a>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Share your monthly electricity bill details securely using the form—our team
                  reviews every submission to prepare an accurate consultation.
                </p>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7 rounded-2xl border border-emerald-950/10 bg-white p-6 sm:p-8 lg:p-10">
            {submittedRef ? (
              <div className="py-10 text-center">
                <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#F0FDF4] text-[#14532D]">
                  <CheckCircle2 className="h-8 w-8 text-[#22C55E]" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-[#1F2937]">
                  Thank You! Your Solar Enquiry Is Received
                </h3>
                <p className="mt-2.5 text-[15px] text-gray-600 max-w-md mx-auto">
                  Your request has been saved securely under reference{' '}
                  <span className="font-semibold text-[#14532D] tabular-nums">#{submittedRef}</span>
                  . Our team will reach out to discuss your site assessment and quotation.
                </p>
                <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#22C55E] px-6 py-2.5 text-sm font-semibold text-[#052e16] hover:bg-[#16a34a] hover:text-white transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send Copy on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-emerald-950/15 px-6 py-2.5 text-sm font-semibold text-[#14532D] hover:bg-[#F0FDF4] transition-colors cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enq-name"
                      className="block text-sm font-semibold text-[#1F2937] mb-1.5"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      required
                      maxLength={ENQUIRY_LIMITS.fullNameMax}
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                      }}
                      placeholder="Your full name"
                      className="w-full min-h-[46px] rounded-lg border border-emerald-950/20 px-3.5 text-[15px] text-[#1F2937] placeholder:text-gray-400 focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#22C55E]/30"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enq-mobile"
                      className="block text-sm font-semibold text-[#1F2937] mb-1.5"
                    >
                      Mobile Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="enq-mobile"
                      type="tel"
                      required
                      maxLength={ENQUIRY_LIMITS.mobileMax}
                      value={mobileNumber}
                      onChange={(e) => {
                        setMobileNumber(e.target.value);
                        if (errors.mobileNumber)
                          setErrors((p) => ({ ...p, mobileNumber: undefined }));
                      }}
                      placeholder="10-digit mobile number"
                      className="w-full min-h-[46px] rounded-lg border border-emerald-950/20 px-3.5 text-[15px] text-[#1F2937] tabular-nums placeholder:text-gray-400 focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#22C55E]/30"
                    />
                    {errors.mobileNumber && (
                      <p className="mt-1 text-xs text-red-700">{errors.mobileNumber}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enq-city"
                      className="block text-sm font-semibold text-[#1F2937] mb-1.5"
                    >
                      City / Location <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="enq-city"
                      type="text"
                      required
                      maxLength={ENQUIRY_LIMITS.cityMax}
                      value={cityLocation}
                      onChange={(e) => {
                        setCityLocation(e.target.value);
                        if (errors.cityLocation)
                          setErrors((p) => ({ ...p, cityLocation: undefined }));
                      }}
                      placeholder="Area / Colony, Indore"
                      className="w-full min-h-[46px] rounded-lg border border-emerald-950/20 px-3.5 text-[15px] text-[#1F2937] placeholder:text-gray-400 focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#22C55E]/30"
                    />
                    {errors.cityLocation && (
                      <p className="mt-1 text-xs text-red-700">{errors.cityLocation}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enq-property"
                      className="block text-sm font-semibold text-[#1F2937] mb-1.5"
                    >
                      Property Type <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="enq-property"
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value as PropertyType)}
                      className="w-full min-h-[46px] rounded-lg border border-emerald-950/20 bg-white px-3.5 text-[15px] text-[#1F2937] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#22C55E]/30"
                    >
                      {PROPERTY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enq-bill"
                      className="block text-sm font-semibold text-[#1F2937] mb-1.5"
                    >
                      Monthly Electricity Bill (₹) <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="enq-bill"
                      type="text"
                      required
                      maxLength={ENQUIRY_LIMITS.monthlyBillMax}
                      value={monthlyBill}
                      onChange={(e) => {
                        setMonthlyBill(e.target.value);
                        if (errors.monthlyBill)
                          setErrors((p) => ({ ...p, monthlyBill: undefined }));
                      }}
                      placeholder="e.g. 4,500"
                      className="w-full min-h-[46px] rounded-lg border border-emerald-950/20 px-3.5 text-[15px] text-[#1F2937] tabular-nums placeholder:text-gray-400 focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#22C55E]/30"
                    />
                    {errors.monthlyBill && (
                      <p className="mt-1 text-xs text-red-700">{errors.monthlyBill}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enq-capacity"
                      className="block text-sm font-semibold text-[#1F2937] mb-1.5"
                    >
                      Required Solar Capacity (Optional)
                    </label>
                    <input
                      id="enq-capacity"
                      type="text"
                      maxLength={ENQUIRY_LIMITS.requiredCapacityMax}
                      value={requiredCapacity}
                      onChange={(e) => setRequiredCapacity(e.target.value)}
                      placeholder="e.g. 3 kW, 5 kW, Not sure"
                      className="w-full min-h-[46px] rounded-lg border border-emerald-950/20 px-3.5 text-[15px] text-[#1F2937] placeholder:text-gray-400 focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#22C55E]/30"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enq-message"
                    className="block text-sm font-semibold text-[#1F2937] mb-1.5"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="enq-message"
                    rows={3}
                    maxLength={ENQUIRY_LIMITS.messageMax}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your roof type (RCC / metal shed) or best time to connect."
                    className="w-full rounded-lg border border-emerald-950/20 p-3.5 text-[15px] text-[#1F2937] placeholder:text-gray-400 focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#22C55E]/30"
                  />
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#14532D] px-6 py-3 text-[15px] font-semibold text-white hover:bg-[#166534] disabled:opacity-70 transition-colors cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Saving Enquiry...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        GET MY FREE SOLAR QUOTE
                      </>
                    )}
                  </button>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg border border-emerald-950/15 bg-[#F0FDF4] px-5 py-3 text-sm font-semibold text-[#14532D] hover:bg-[#dcfce7] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 text-[#16a34a]" />
                    WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

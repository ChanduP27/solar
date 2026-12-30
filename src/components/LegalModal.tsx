import { useEffect } from 'react';
import { X } from 'lucide-react';
import { BRAND } from '../lib/constants';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!type) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [type, onClose]);

  if (!type) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-emerald-950/10">
          <h3 id="legal-modal-title" className="font-display text-2xl font-bold text-[#14532D]">
            {type === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal notice"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-emerald-950/10 text-[#1F2937] hover:bg-[#F0FDF4] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-gray-700">
          {type === 'privacy' ? (
            <>
              <p>
                {BRAND.name} respects the privacy of every visitor and customer. Information
                submitted through our solar enquiry form (such as your name, mobile number,
                location, property type, monthly electricity bill, and project notes) is used solely
                to respond to your solar consultation or quotation request.
              </p>
              <p>
                Enquiry records are stored securely with restricted administrative access and are
                not publicly viewable. We do not sell your personal contact information to third
                parties.
              </p>
              <p>
                When you choose to contact us via WhatsApp, your message opens directly inside the
                WhatsApp application and is governed by WhatsApp&apos;s own privacy terms.
              </p>
            </>
          ) : (
            <>
              <p>
                Information presented on the {BRAND.name} website is intended for general
                awareness regarding rooftop solar installation services in {BRAND.location}.
              </p>
              <p>
                Results displayed by the interactive Solar Savings Calculator are indicative
                estimates only. Actual electricity generation, system sizing, installation
                timelines, and bill savings depend on roof orientation, shading, weather, utility
                tariffs, equipment selection, and applicable regulations.
              </p>
              <p>
                Any government subsidy or net metering eligibility is subject to current central
                and state government scheme rules, utility guidelines, and official verification.
                Final project scope, timelines, and pricing are confirmed only through a formal
                written proposal after site assessment.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

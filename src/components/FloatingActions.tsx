import { MessageCircle, Phone, FileText } from 'lucide-react';
import { BRAND, type SiteSettingsData } from '../lib/constants';
import { buildWhatsAppUrl } from '../lib/validation';

interface FloatingActionsProps {
  settings: SiteSettingsData;
  onGetQuote: () => void;
}

export function FloatingActions({ settings, onGetQuote }: FloatingActionsProps) {
  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${BRAND.name}, I would like to enquire about solar installation in Indore.`
  );

  const hasPhone = Boolean(settings.phoneNumber.trim());
  const telUrl = `tel:${settings.phoneNumber.replace(/\s+/g, '')}`;

  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Enquiry"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 rounded-full bg-[#22C55E] px-5 py-3.5 text-sm font-semibold text-[#052e16] shadow-lg hover:bg-[#16a34a] hover:text-white transition-all hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
      >
        <MessageCircle className="h-5 w-5" />
        <span>WhatsApp</span>
      </a>

      {/* Compact Mobile Sticky Action Bar (height ~56px, strictly <= 15% viewport height) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-emerald-950/10 bg-white/95 backdrop-blur-md px-3 py-2 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
        {hasPhone ? (
          <a
            href={telUrl}
            className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-emerald-950/15 bg-white px-2 text-xs font-semibold text-[#14532D]"
          >
            <Phone className="h-4 w-4" />
            Call
          </a>
        ) : (
          <button
            type="button"
            onClick={onGetQuote}
            className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-emerald-950/15 bg-white px-2 text-xs font-semibold text-[#14532D] cursor-pointer"
          >
            <Phone className="h-4 w-4" />
            Call Back
          </button>
        )}

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#22C55E] px-2 text-xs font-semibold text-[#052e16]"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>

        <button
          type="button"
          onClick={onGetQuote}
          className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#14532D] px-2 text-xs font-semibold text-white cursor-pointer"
        >
          <FileText className="h-4 w-4" />
          Free Quote
        </button>
      </div>
    </>
  );
}

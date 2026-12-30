import { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { buildWhatsAppUrl } from '../lib/validation';

interface HeaderProps {
  whatsappNumber: string;
  onRequestQuote: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Residential Solar', href: '#residential' },
  { label: 'Commercial Solar', href: '#commercial' },
  { label: 'Contact Us', href: '#contact' },
];

export function Header({ whatsappNumber, onRequestQuote }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waUrl = buildWhatsAppUrl(
    whatsappNumber,
    'Hello SHRI SANWARIYA SOLAR SOLUTION, I would like to enquire about rooftop solar installation in Indore.'
  );

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-emerald-950/10'
          : 'bg-white border-b border-emerald-950/5'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Single-line Brand */}
        <a
          href="#home"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D] rounded-md shrink-0"
          aria-label="Shri Sanwariya Solar Solution Home"
        >
          <span className="hidden sm:inline-flex">
            <BrandLogo variant="dark" />
          </span>
          <span className="inline-flex sm:hidden">
            <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#14532D]">
                <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
                  <circle cx="16" cy="11.5" r="4.5" fill="#FACC15" />
                  <path d="M6.5 25L9.5 17.5H22.5L25.5 25H6.5Z" fill="#22C55E" />
                </svg>
              </span>
              <span className="font-display text-sm font-bold tracking-tight text-[#14532D]">
                Shri Sanwariya Solar
              </span>
            </span>
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6 text-[14px] font-medium text-[#1F2937]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#14532D] underline-offset-8 hover:underline decoration-[#22C55E] decoration-2 transition-colors focus-visible:outline-2 focus-visible:outline-[#14532D] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA & mobile controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onRequestQuote}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#14532D] px-5 py-2.5 text-[13px] font-semibold tracking-wide text-white hover:bg-[#166534] active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            GET FREE QUOTE
          </button>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Enquiry"
            className="inline-flex xl:hidden h-10 w-10 items-center justify-center rounded-lg bg-[#22C55E] text-[#052e16] hover:bg-[#16a34a] hover:text-white transition-colors shrink-0"
          >
            <MessageCircle className="h-5 w-5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex xl:hidden h-10 w-10 items-center justify-center rounded-lg border border-emerald-950/15 text-[#14532D] hover:bg-[#F0FDF4] transition-colors shrink-0 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-emerald-950/10 bg-white px-4 pb-5 pt-3 shadow-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-medium text-[#1F2937] hover:bg-[#F0FDF4] hover:text-[#14532D] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 pt-3 border-t border-emerald-950/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRequestQuote();
              }}
              className="flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#14532D] px-5 text-sm font-semibold text-white hover:bg-[#166534] transition-colors cursor-pointer"
            >
              GET FREE QUOTE
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#22C55E] px-5 text-sm font-semibold text-[#052e16] hover:bg-[#16a34a] hover:text-white transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

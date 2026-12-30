import { MessageCircle, MapPin, Phone, Mail, Lock } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND, SERVICES, type SiteSettingsData } from '../lib/constants';
import { buildWhatsAppUrl } from '../lib/validation';

interface FooterProps {
  settings: SiteSettingsData;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
  onOpenAdmin: () => void;
}

export function Footer({ settings, onOpenLegal, onOpenAdmin }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${BRAND.name}, I would like to enquire about solar panel installation in Indore.`
  );

  return (
    <footer className="bg-[#052e16] text-emerald-50/90 pb-20 md:pb-0">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Intro */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label={BRAND.name}>
              <BrandLogo variant="light" compact />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-emerald-100/80 max-w-sm">
              Dedicated residential, commercial, industrial, and on-grid rooftop solar installation
              and consultation services serving {BRAND.location}.
            </p>
            <p className="mt-4 font-display text-sm font-semibold text-[#FACC15]">
              {BRAND.tagline}
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#22C55E] px-5 py-2 text-sm font-semibold text-[#052e16] hover:bg-[#16a34a] hover:text-white transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Enquiry
            </a>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-emerald-100/80">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About Us', href: '#about' },
                { label: 'Solar Calculator', href: '#calculator' },
                { label: 'Projects', href: '#projects' },
                { label: 'FAQ', href: '#faq' },
                { label: 'Contact Us', href: '#contact' },
              ].map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-[#FACC15] transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solar Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Solar Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-emerald-100/80">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <a href="#services" className="hover:text-[#FACC15] transition-colors">
                    {svc.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className="hover:text-[#FACC15] transition-colors">
                  Solar Consultation &amp; Maintenance
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info (verified only) */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-emerald-100/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#FACC15] shrink-0 mt-0.5" />
                <span>
                  {settings.officeAddress ? `${settings.officeAddress}, ` : ''}
                  {BRAND.location}
                </span>
              </li>
              {settings.phoneNumber && (
                <li className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 text-[#FACC15] shrink-0 mt-0.5" />
                  <a
                    href={`tel:${settings.phoneNumber.replace(/\s+/g, '')}`}
                    className="hover:text-[#FACC15] tabular-nums"
                  >
                    {settings.phoneNumber}
                  </a>
                </li>
              )}
              {settings.email && (
                <li className="flex items-start gap-2.5">
                  <Mail className="h-4 w-4 text-[#FACC15] shrink-0 mt-0.5" />
                  <a href={`mailto:${settings.email}`} className="hover:text-[#FACC15] break-all">
                    {settings.email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between text-xs text-emerald-100/70">
          <p>
            &copy; {currentYear} {BRAND.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1 hover:text-[#FACC15] transition-colors cursor-pointer"
            >
              <Lock className="h-3 w-3" />
              Owner Console
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

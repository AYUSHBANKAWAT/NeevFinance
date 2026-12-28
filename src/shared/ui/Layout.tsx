import { useEffect, useState, type ReactNode } from 'react';
import { Facebook, Instagram, Linkedin, Mail, Menu, Phone, X } from 'lucide-react';
import { MarketTickerBar } from '../../features/markets';
import { envConfig } from '../config/env';
import { siteConfig } from '../config/siteConfig';
import type { SectionId } from '../types/routes';

interface LayoutProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  children: ReactNode;
}

const primaryNav: { id: SectionId; label: string }[] = [
  { id: 'markets', label: 'Markets' },
  { id: 'products', label: 'Products' },
  { id: 'notifications', label: 'Updates' },
  { id: 'calculators', label: 'Calculators' },
  { id: 'global', label: 'Global' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

const socialIcons = {
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
};

export function Layout({ activeSection, onNavigate, children }: LayoutProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, section: SectionId) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(section);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}>
      <header className={`site-header ${scrolled || menuOpen ? 'is-solid' : ''}`}>
        {/* Row 1: HDFC SKY-inspired live-style market ticker strip */}
        <MarketTickerBar onOpenMarkets={() => onNavigate('markets')} />

        {/* Row 2: Crisp light primary navigation bar */}
        <div className="mx-auto flex h-[4.1rem] max-w-[1440px] items-center justify-between gap-5 px-4 sm:px-6">
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, 'top')}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap"
            aria-label={`${siteConfig.brandName} back to top`}
          >
            <svg
              aria-hidden="true"
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              className="shrink-0"
            >
              <defs>
                <linearGradient id="neevLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#242b6e" />
                  <stop offset="100%" stopColor="#4e5df0" />
                </linearGradient>
              </defs>
              <rect width="28" height="28" rx="7" fill="url(#neevLogoGrad)" />
              <path
                d="M7 20V9.5L17.5 18.5V8M17.5 8L21 11.5M17.5 8L14 11.5"
                stroke="#ffffff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span
              style={{
                fontSize: '1.1rem',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1,
                color: 'var(--surface-ink)',
              }}
            >
              {siteConfig.brandName}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            {primaryNav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={activeSection === item.id ? 'location' : undefined}
                className="nav-link"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            {envConfig.enableDevBanner && (
              <span
                className="inline-flex items-center px-2 py-0.5 text-[11px] font-bold tracking-wider uppercase rounded"
                style={{
                  backgroundColor: 'rgba(78, 93, 240, 0.1)',
                  border: '1px solid rgba(78, 93, 240, 0.3)',
                  color: 'var(--accent-navy)',
                }}
              >
                DEV
              </span>
            )}
            <a
              href="#portal"
              onClick={(e) => handleNavClick(e, 'portal')}
              aria-current={activeSection === 'portal' ? 'location' : undefined}
              className="hidden sm:inline-flex btn-outline-navy whitespace-nowrap"
            >
              Login
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="hidden sm:inline-flex items-center whitespace-nowrap px-4 py-2 text-sm font-bold text-white rounded-[10px] transition-[transform,filter] duration-150 hover:brightness-105"
              style={{
                background: 'var(--cta-gradient)',
                boxShadow: '0 4px 12px rgba(36, 43, 110, 0.2)',
              }}
            >
              Get Started
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-site-menu"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden items-center justify-center p-2 cursor-pointer rounded-lg"
              style={{
                background: '#ffffff',
                border: '1.5px solid var(--border)',
                color: 'var(--surface-ink)',
              }}
            >
              {menuOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <nav
          id="mobile-site-menu"
          aria-label="Mobile navigation"
          className="mobile-menu-panel lg:hidden"
        >
          <div className="mx-auto max-w-[1280px] px-5 py-3 sm:px-8 flex flex-col divide-y" style={{ borderColor: 'var(--border)' }}>
            {primaryNav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={activeSection === item.id ? 'location' : undefined}
                className="py-3.5 type-body font-semibold flex items-center justify-between"
                style={{
                  color: activeSection === item.id ? 'var(--accent)' : 'var(--ink)',
                  borderColor: 'var(--border)',
                }}
              >
                <span>{item.label}</span>
              </a>
            ))}
            <a
              href="#portal"
              onClick={(e) => handleNavClick(e, 'portal')}
              aria-current={activeSection === 'portal' ? 'location' : undefined}
              className="py-3.5 type-body font-bold"
              style={{ color: 'var(--accent)', borderColor: 'var(--border)' }}
            >
              Login / Portal
            </a>
          </div>
        </nav>
      )}

      <main className="flex-1">{children}</main>

      <footer className="on-dark mt-auto" style={{ backgroundColor: 'var(--surface-ink)', color: 'var(--ink-on-dark)' }}>
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <span
                  style={{
                    fontSize: '1.35rem',
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                  }}
                >
                  {siteConfig.brandName}
                </span>
              </div>
              <p className="mt-1 type-sm font-semibold" style={{ color: 'var(--accent-brass)' }}>
                {siteConfig.tagline}
              </p>
              <p className="mt-4 type-body prose-measure" style={{ color: 'var(--ink-on-dark-muted)' }}>
                {siteConfig.mission}
              </p>

              <div className="mt-6 flex flex-col gap-2 type-sm tabular-nums" style={{ color: 'var(--ink-on-dark-muted)' }}>
                <p>{siteConfig.headquarters}</p>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-2 w-fit transition-colors duration-150 hover:text-white"
                >
                  <Phone size={15} strokeWidth={1.75} style={{ color: 'var(--accent-brass)' }} />
                  {siteConfig.phone}
                </a>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="inline-flex items-center gap-2 w-fit transition-colors duration-150 hover:text-white"
                >
                  <Mail size={15} strokeWidth={1.75} style={{ color: 'var(--accent-brass)' }} />
                  {siteConfig.contactEmail}
                </a>
              </div>

              <div className="mt-6 flex items-center gap-3">
                {siteConfig.socials.map((social) => {
                  const Icon = socialIcons[social.label as keyof typeof socialIcons];
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full transition-[color,border-color,background-color] duration-150 hover:text-white hover:bg-white/10"
                      style={{
                        border: '1px solid var(--border-dark)',
                        color: 'var(--ink-on-dark-muted)',
                      }}
                    >
                      <Icon size={16} strokeWidth={1.75} />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h3 className="type-sm font-bold" style={{ color: 'var(--accent-brass)' }}>
                  Explore
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5 list-none p-0 m-0">
                  {[
                    { id: 'markets' as SectionId, label: 'Share market pulse' },
                    { id: 'products' as SectionId, label: 'Products and services' },
                    { id: 'notifications' as SectionId, label: 'Updates and forms' },
                    { id: 'calculators' as SectionId, label: 'Financial calculators' },
                    { id: 'global' as SectionId, label: 'Global and NRI desk' },
                  ].map((link) => (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={(e) => handleNavClick(e, link.id)}
                        className="type-sm transition-colors duration-150 hover:text-white"
                        style={{ color: 'var(--ink-on-dark-muted)' }}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="type-sm font-bold" style={{ color: 'var(--accent-brass)' }}>
                  Firm
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5 list-none p-0 m-0">
                  {[
                    { id: 'about' as SectionId, label: 'About Komal Sharma' },
                    { id: 'portal' as SectionId, label: 'Client login' },
                    { id: 'contact' as SectionId, label: 'Contact Thane office' },
                  ].map((link) => (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={(e) => handleNavClick(e, link.id)}
                        className="type-sm transition-colors duration-150 hover:text-white"
                        style={{ color: 'var(--ink-on-dark-muted)' }}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href={siteConfig.fundzBazarLoginUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="type-sm transition-colors duration-150 hover:text-white"
                      style={{ color: 'var(--ink-on-dark-muted)' }}
                    >
                      FundzBazar sign in
                    </a>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h3 className="type-sm font-bold" style={{ color: 'var(--accent-brass)' }}>
                  Registration
                </h3>
                <p className="mt-4 type-sm" style={{ color: 'var(--ink-on-dark-muted)' }}>
                  {siteConfig.regulatoryFooter}
                </p>
              </div>
            </div>
          </div>

          <div
            className="mt-12 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
            style={{ borderTop: '1px solid var(--border-dark)' }}
          >
            <p className="type-sm prose-measure" style={{ color: 'var(--ink-on-dark-muted)' }}>
              {siteConfig.disclaimerNote}
            </p>
            <p className="type-sm shrink-0 tabular-nums" style={{ color: 'var(--ink-on-dark-muted)' }}>
              © 2026 {siteConfig.brandName.toUpperCase()}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

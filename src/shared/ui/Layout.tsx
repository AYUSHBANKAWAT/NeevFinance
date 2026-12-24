import { useEffect, useState, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import type { SectionId } from '../types/routes';

interface LayoutProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  children: ReactNode;
}

const primaryNav: { id: SectionId; label: string }[] = [
  { id: 'products', label: 'Products' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'calculators', label: 'Calculators' },
  { id: 'global', label: 'Global desk' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Layout({ activeSection, onNavigate, children }: LayoutProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isTransparent = !scrolled && !menuOpen;

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, section: SectionId) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(section);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}>
      <header className={`site-header ${isTransparent ? 'is-transparent on-dark' : 'is-solid'}`}>
        <div className="mx-auto flex h-[4.5rem] max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8">
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, 'top')}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap"
            aria-label={`${siteConfig.brandName} back to top`}
          >
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 shrink-0"
              style={{ backgroundColor: isTransparent ? 'var(--accent-brass)' : 'var(--accent)' }}
            />
            <span
              style={{
                fontSize: '1.25rem',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1,
              }}
            >
              {siteConfig.brandName}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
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

          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#portal"
              onClick={(e) => handleNavClick(e, 'portal')}
              aria-current={activeSection === 'portal' ? 'location' : undefined}
              className="hidden sm:inline-flex items-center whitespace-nowrap type-sm font-semibold px-4 py-2 transition-[color,background-color,border-color] duration-150"
              style={{
                border: isTransparent ? '1px solid rgba(244,246,243,0.45)' : '1px solid var(--border)',
                color: isTransparent ? 'var(--ink-on-dark)' : 'var(--ink)',
                borderRadius: '2px',
                backgroundColor:
                  !isTransparent && activeSection === 'portal' ? 'var(--surface-subtle)' : 'transparent',
              }}
            >
              Portal preview
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-site-menu"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden items-center justify-center p-2 cursor-pointer"
              style={{
                background: 'transparent',
                border: isTransparent ? '1px solid rgba(244,246,243,0.35)' : '1px solid var(--border)',
                color: 'inherit',
                borderRadius: '2px',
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
          <div className="mx-auto max-w-[1280px] px-5 py-4 sm:px-8 flex flex-col divide-y" style={{ borderColor: 'var(--border)' }}>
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
              className="py-3.5 type-body font-semibold"
              style={{ color: 'var(--accent)', borderColor: 'var(--border)' }}
            >
              Portal preview
            </a>
          </div>
        </nav>
      )}

      <main className="flex-1">{children}</main>

      <footer className="on-dark mt-auto" style={{ backgroundColor: 'var(--surface-ink)', color: 'var(--ink-on-dark)' }}>
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div
                style={{
                  fontSize: '1.35rem',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                }}
              >
                {siteConfig.brandName}
              </div>
              <p className="mt-4 type-body prose-measure" style={{ color: 'var(--ink-on-dark-muted)' }}>
                Clear product references, Indian finance notifications, and interactive planning tools designed for discerning investors and family offices.
              </p>
              <p className="mt-6 type-sm tabular-nums" style={{ color: 'var(--ink-on-dark-muted)' }}>
                {siteConfig.headquarters}
                <br />
                {siteConfig.phone}
                <br />
                {siteConfig.contactEmail}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h3 className="type-sm font-semibold" style={{ color: 'var(--accent-brass)' }}>
                  Explore
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5 list-none p-0 m-0">
                  {[
                    { id: 'products' as SectionId, label: 'Products catalog' },
                    { id: 'notifications' as SectionId, label: 'India notifications' },
                    { id: 'calculators' as SectionId, label: 'Planning calculators' },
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
                <h3 className="type-sm font-semibold" style={{ color: 'var(--accent-brass)' }}>
                  Firm
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5 list-none p-0 m-0">
                  {[
                    { id: 'about' as SectionId, label: 'About and governance' },
                    { id: 'portal' as SectionId, label: 'Portal preview' },
                    { id: 'contact' as SectionId, label: 'Regional offices' },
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

              <div className="col-span-2 sm:col-span-1">
                <h3 className="type-sm font-semibold" style={{ color: 'var(--accent-brass)' }}>
                  Regulatory context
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
              © 2026 {siteConfig.brandName}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

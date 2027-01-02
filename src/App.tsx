import { useCallback, useEffect, useState } from 'react';
import { Layout } from './shared/ui/Layout';
import { ErrorBoundary } from './shared/ui/ErrorBoundary';
import { SECTION_ORDER, type SectionId } from './shared/types/routes';
import { HomePage } from './features/home';
import { MarketsPage } from './features/markets';
import { ProductsPage } from './features/products';
import { NotificationsPage } from './features/notifications';
import { CalculatorsPage } from './features/calculators';
import { AboutPage, TechnologyPlatformSection } from './features/about';
import { PortalPage } from './features/portal';
import { ContactPage } from './features/contact';

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('top');

  const scrollToSection = useCallback((section: SectionId) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';

    setActiveSection(section);
    window.history.replaceState(null, '', section === 'top' ? '#top' : `#${section}`);

    if (section === 'top') {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const target = document.getElementById(section);
    if (target) {
      target.scrollIntoView({ behavior, block: 'start' });
    }
  }, []);

  // Honor deep-link hash on initial load
  useEffect(() => {
    const raw = window.location.hash.replace(/^#/, '') as SectionId;
    if (raw && SECTION_ORDER.includes(raw) && raw !== 'top') {
      const timer = window.setTimeout(() => {
        document.getElementById(raw)?.scrollIntoView({ behavior: 'auto', block: 'start' });
        setActiveSection(raw);
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, []);

  // Scroll-spy keeps navbar active indicator synced as user scrolls up or down
  useEffect(() => {
    const elements = SECTION_ORDER.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));

        if (visible[0]?.target.id) {
          const next = visible[0].target.id as SectionId;
          setActiveSection(next);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: 0,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <Layout activeSection={activeSection} onNavigate={scrollToSection}>
      <ErrorBoundary moduleName="Home">
        <HomePage onNavigate={scrollToSection} />
      </ErrorBoundary>

      <section id="markets" style={{ backgroundColor: 'var(--surface-subtle)' }}>
        <ErrorBoundary moduleName="Markets">
          <MarketsPage onNavigate={scrollToSection} />
        </ErrorBoundary>
      </section>

      <section id="products" style={{ backgroundColor: 'var(--bg)' }}>
        <ErrorBoundary moduleName="Products">
          <ProductsPage onNavigate={scrollToSection} />
        </ErrorBoundary>
      </section>

      <section id="calculators" style={{ backgroundColor: 'var(--surface-subtle)' }}>
        <ErrorBoundary moduleName="Calculators">
          <CalculatorsPage onNavigate={scrollToSection} />
        </ErrorBoundary>
      </section>

      <section id="about" style={{ backgroundColor: 'var(--bg)' }}>
        <ErrorBoundary moduleName="About">
          <AboutPage />
        </ErrorBoundary>
      </section>

      <section id="notifications" style={{ backgroundColor: 'var(--surface-subtle)' }}>
        <ErrorBoundary moduleName="Notifications">
          <NotificationsPage />
        </ErrorBoundary>
      </section>

      <section id="platform-partner" style={{ backgroundColor: 'var(--bg)' }}>
        <ErrorBoundary moduleName="Technology platform partner">
          <TechnologyPlatformSection onNavigate={scrollToSection} />
        </ErrorBoundary>
      </section>

      <section id="portal" style={{ backgroundColor: 'var(--surface-subtle)' }}>
        <ErrorBoundary moduleName="Portal preview">
          <PortalPage />
        </ErrorBoundary>
      </section>

      <section id="contact" style={{ backgroundColor: 'var(--bg)' }}>
        <ErrorBoundary moduleName="Contact">
          <ContactPage />
        </ErrorBoundary>
      </section>
    </Layout>
  );
}

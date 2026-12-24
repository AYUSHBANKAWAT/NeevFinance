import { ArrowRight } from 'lucide-react';
import { HeroAtmosphere } from '../../shared/ui/ArchitecturalVisual';
import type { SectionId } from '../../shared/types/routes';
import { notifications } from '../notifications';

interface HomePageProps {
  onNavigate: (section: SectionId) => void;
}

const latestNotices = notifications.slice(0, 4);

const sectorExposure = [
  { name: 'Financial services', weight: 32.4 },
  { name: 'Information technology', weight: 16.8 },
  { name: 'Energy and infrastructure', weight: 14.2 },
  { name: 'Healthcare and pharma', weight: 11.6 },
  { name: 'Consumer and automotive', weight: 10.5 },
  { name: 'Cash, gold and others', weight: 14.5 },
];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <section
      id="top"
      className="on-dark relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20"
      style={{ backgroundColor: 'var(--surface-ink)', color: 'var(--ink-on-dark)' }}
    >
      <HeroAtmosphere />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mx-auto max-w-[980px] text-center">
          <h1 className="type-hero hero-rise">
            Quiet clarity for Indian wealth and finance.
          </h1>
          <p className="hero-rise-delay mx-auto mt-6 type-body prose-measure" style={{ color: 'var(--ink-on-dark-muted)' }}>
            Structured product guides, India regulatory notifications, and interactive planning tools in one modular, read-only hub.
          </p>
          <div className="hero-rise-delay mt-9 flex justify-center">
            <button type="button" onClick={() => onNavigate('products')} className="btn-primary-light">
              Explore products
              <ArrowRight size={18} strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* 12-column modern modular bento stage: Dispatch (7) + Sector Exposure Matrix (5) */}
        <div className="hero-rise-delay mt-16 sm:mt-20 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div
            className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between"
            style={{ backgroundColor: 'rgba(20, 50, 40, 0.92)', border: '1px solid var(--border-dark)' }}
          >
            <div
              className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between pb-4"
              style={{ borderBottom: '1px solid var(--border-dark)' }}
            >
              <h2 className="type-body font-bold" style={{ color: 'var(--ink-on-dark)' }}>
                India and finance dispatch
              </h2>
              <a
                href="#notifications"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('notifications');
                }}
                className="type-sm font-semibold inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-white"
                style={{ color: 'var(--accent-brass)' }}
              >
                All updates
                <ArrowRight size={14} strokeWidth={2} />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
              {latestNotices.map((item) => (
                <article key={item.id} className="py-5 flex flex-col justify-between" style={{ borderBottom: '1px solid var(--border-dark)' }}>
                  <div>
                    <p className="type-sm tabular-nums" style={{ color: 'var(--accent-brass)' }}>
                      {item.date} · {item.authority}
                    </p>
                    <h3 className="mt-1.5 type-body font-semibold" style={{ color: 'var(--ink-on-dark)' }}>
                      <a
                        href="#notifications"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('notifications');
                        }}
                        className="hover:underline"
                      >
                        {item.title}
                      </a>
                    </h3>
                  </div>
                  <p className="mt-2 type-sm" style={{ color: 'var(--ink-on-dark-muted)' }}>
                    {item.impactArea}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div
            className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between"
            style={{ backgroundColor: 'rgba(12, 33, 26, 0.94)', border: '1px solid var(--border-dark)' }}
          >
            <div>
              <div className="flex items-baseline justify-between gap-4 pb-4" style={{ borderBottom: '1px solid var(--border-dark)' }}>
                <h2 className="type-body font-bold" style={{ color: 'var(--ink-on-dark)' }}>
                  Illustrative sector exposure matrix
                </h2>
                <span className="type-sm tabular-nums" style={{ color: 'var(--ink-on-dark-muted)' }}>
                  100% model
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-4">
                {sectorExposure.map((sector) => (
                  <div key={sector.name}>
                    <div className="flex items-baseline justify-between gap-3 type-sm">
                      <span style={{ color: 'var(--ink-on-dark)' }}>{sector.name}</span>
                      <span className="font-semibold tabular-nums" style={{ color: 'var(--accent-brass)' }}>
                        {sector.weight.toFixed(1)}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full" style={{ backgroundColor: 'rgba(244,246,243,0.1)' }}>
                      <div className="h-full" style={{ width: `${sector.weight}%`, backgroundColor: 'var(--accent-brass)' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 pt-4 type-sm" style={{ borderTop: '1px solid var(--border-dark)', color: 'var(--ink-on-dark-muted)' }}>
              Reference Indian equity allocation template used for reading and rebalancing context.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomePage;

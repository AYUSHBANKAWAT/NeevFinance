import { GovernanceVisual } from '../../shared/ui/ArchitecturalVisual';
import type { RoutePath } from '../../shared/types/routes';
import { hubCities, leadershipTeam } from './data';

export function AboutPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6">
            <h2 className="type-heading" style={{ color: 'var(--ink)' }}>
              Independent stewardship built for long horizons
            </h2>
            <p className="mt-4 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
              Inspired by open-architecture multi-family offices and transparent digital investment platforms, this reference site brings institutional discipline, plain-language product education, and regulatory tracking together without product push.
            </p>
            <p className="mt-4 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
              Every page is structured for returning visitors who want to double-check product terms, review RBI or SEBI updates, model long-term cash flows, and prepare sharper conversations with qualified advisors.
            </p>
          </div>
          <div className="lg:col-span-6">
            <GovernanceVisual />
          </div>
        </div>

        <section className="mt-20">
          <h2 className="type-heading" style={{ color: 'var(--ink)' }}>
            Principles that guide our content
          </h2>
          <div
            className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-x-10"
            style={{ borderTop: '1px solid var(--border)' }}
          >
            {[
              {
                title: 'Open-architecture clarity',
                body: 'Explain strengths, liquidity limits, fees, and risks side by side across mutual funds, fixed income, equity, and private alternatives.',
              },
              {
                title: 'Regulation-first context',
                body: 'Anchor every product and cross-border topic to the relevant Indian authority including SEBI, RBI, AMFI, PFRDA, and IFSCA.',
              },
              {
                title: 'Calm, read-only design',
                body: 'Avoid noisy price tickers, countdown banners, and promotional popups so readers can focus on long-term wealth decisions.',
              },
            ].map((item) => (
              <div key={item.title} className="py-8" style={{ borderBottom: '1px solid var(--border)' }}>
                <h3 className="type-body font-bold" style={{ color: 'var(--ink)' }}>
                  {item.title}
                </h3>
                <p className="mt-3 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <h2 className="type-heading" style={{ color: 'var(--ink)' }}>
            Illustrative advisory leadership
          </h2>
          <p className="mt-3 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
            Replace these placeholder profiles with your own founding partners and research heads inside src/features/about/data.ts.
          </p>

          <div
            className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-12"
            style={{ borderTop: '1px solid var(--border)' }}
          >
            {leadershipTeam.map((person) => (
              <article key={person.name} className="py-8" style={{ borderBottom: '1px solid var(--border)' }}>
                <h3 className="type-body font-bold" style={{ color: 'var(--ink)' }}>
                  {person.name}
                </h3>
                <p className="mt-1 type-sm font-semibold" style={{ color: 'var(--accent)' }}>
                  {person.title}
                </p>
                <p className="mt-3 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
                  {person.focus}
                </p>
                <p className="mt-3 type-sm" style={{ color: 'var(--ink)' }}>
                  {person.experience}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div>
              <h2 className="type-heading" style={{ color: 'var(--ink)' }}>
                Presence across eight Indian hubs
              </h2>
              <p className="mt-3 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
                Serving resident families, business owners, and overseas Indian households across major financial centers.
              </p>
            </div>
            <button type="button" onClick={() => onNavigate('contact')} className="btn-primary self-start sm:self-auto">
              View office directory
            </button>
          </div>

          <div
            className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-6 py-8"
            style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
          >
            {hubCities.map((office) => (
              <div key={office.city}>
                <p className="type-body font-bold" style={{ color: 'var(--ink)' }}>
                  {office.city}
                </p>
                <p className="type-sm mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                  {office.role}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default AboutPage;

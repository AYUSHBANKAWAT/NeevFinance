import {
  ArrowRight,
  Banknote,
  Building2,
  Compass,
  Landmark,
  Mail,
  Phone,
  PieChart,
  ShieldCheck,
} from 'lucide-react';
import { HeroAtmosphere } from '../../shared/ui/ArchitecturalVisual';
import { siteConfig } from '../../shared/config/siteConfig';
import type { SectionId } from '../../shared/types/routes';
import { notifications } from '../notifications';

interface HomePageProps {
  onNavigate: (section: SectionId) => void;
}

const latestNotices = notifications.slice(0, 4);

const coreServices = [
  {
    name: 'Financial planning (AI-assisted)',
    desc: 'Structured goal plans shaped by AI from your basic financial inputs.',
    Icon: Compass,
  },
  {
    name: 'Life insurance',
    desc: 'First and foremost step protecting family income and liabilities.',
    Icon: ShieldCheck,
  },
  {
    name: 'Mutual funds and equity',
    desc: 'Diversified funds and listed equity aligned to your horizon and risk.',
    Icon: PieChart,
  },
  {
    name: 'Fixed income and P2P',
    desc: 'Bonds, debentures, NCDs, FDs, and RBI-regulated P2P lending.',
    Icon: Landmark,
  },
  {
    name: 'UHNI wealth and GIFT City',
    desc: 'PMS, AIF strategies, and global cross-border access via IFSC.',
    Icon: Building2,
  },
  {
    name: 'Loans comparison',
    desc: 'Free comparison across home, business, personal, and education loans.',
    Icon: Banknote,
  },
];

const firmFacts = [
  { label: 'Incorporated', value: '2021' },
  { label: 'Clients served', value: '500+' },
  { label: 'Founder experience', value: '12+ yrs' },
  { label: 'FundzBazar reach', value: '600+ cities' },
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
            Right product for your wealth and risk profile.
          </h1>
          <p className="hero-rise-delay mx-auto mt-6 type-body prose-measure" style={{ color: 'var(--ink-on-dark-muted)' }}>
            Helping you grow your wealth beyond banking with mutual funds, insurance, bonds, FDs, Smallcase, and goal planning powered by FundzBazar.
          </p>
          <div className="hero-rise-delay mt-9 flex flex-wrap justify-center gap-4">
            <button type="button" onClick={() => onNavigate('products')} className="btn-primary-light">
              Explore products
              <ArrowRight size={18} strokeWidth={2} />
            </button>
          </div>
          <div
            className="hero-rise-delay mt-6 flex flex-wrap justify-center gap-6 type-sm tabular-nums"
            style={{ color: 'var(--ink-on-dark-muted)' }}
          >
            <a href={siteConfig.phoneHref} className="inline-flex items-center gap-1.5 hover:text-white transition-colors duration-150">
              <Phone size={14} strokeWidth={1.75} style={{ color: 'var(--accent-brass)' }} />
              {siteConfig.phone}
            </a>
            <a href={`mailto:${siteConfig.contactEmail}`} className="inline-flex items-center gap-1.5 hover:text-white transition-colors duration-150">
              <Mail size={14} strokeWidth={1.75} style={{ color: 'var(--accent-brass)' }} />
              {siteConfig.contactEmail}
            </a>
          </div>
        </div>

        {/* 12-column modern modular bento stage: 6 Core Services (7) + Dispatch & Firm Snapshot (5) */}
        <div className="hero-rise-delay mt-14 sm:mt-16 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div
            className="lg:col-span-7 p-6 sm:p-8 flex flex-col"
            style={{ backgroundColor: 'rgba(20, 50, 40, 0.92)', border: '1px solid var(--border-dark)' }}
          >
            <div
              className="flex items-baseline justify-between gap-4 pb-4"
              style={{ borderBottom: '1px solid var(--border-dark)' }}
            >
              <h2 className="type-body font-bold" style={{ color: 'var(--ink-on-dark)' }}>
                Core services
              </h2>
              <a
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('products');
                }}
                className="type-sm font-semibold inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-white"
                style={{ color: 'var(--accent-brass)' }}
              >
                All products
                <ArrowRight size={14} strokeWidth={2} />
              </a>
            </div>

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 sm:grid-rows-3 gap-x-8">
              {coreServices.map(({ name, desc, Icon }, idx) => {
                const isLastMobile = idx === coreServices.length - 1;
                const isLastRowDesktop = idx >= coreServices.length - 2;
                return (
                  <article
                    key={name}
                    className={`py-6 flex items-center gap-4 ${isLastMobile ? '' : 'border-b'} ${isLastRowDesktop ? 'sm:border-b-0' : 'sm:border-b'}`}
                    style={{ borderColor: 'var(--border-dark)' }}
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center"
                      style={{
                        backgroundColor: 'rgba(200, 168, 102, 0.14)',
                        border: '1px solid rgba(200, 168, 102, 0.35)',
                        color: 'var(--accent-brass)',
                        borderRadius: '2px',
                      }}
                    >
                      <Icon size={18} strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3 className="type-body font-semibold" style={{ color: 'var(--ink-on-dark)' }}>
                        {name}
                      </h3>
                      <p className="mt-1 type-sm" style={{ color: 'var(--ink-on-dark-muted)' }}>
                        {desc}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div
              className="mt-2 pt-4 flex flex-wrap items-center justify-between gap-3 type-sm"
              style={{ borderTop: '1px solid var(--border-dark)', color: 'var(--ink-on-dark-muted)' }}
            >
              <span>Platform partner: Prudent FundzBazar · 34 states</span>
              <a
                href="https://frm.finfinity.co.in/?utm_campaign=111000"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold inline-flex items-center gap-1 transition-colors duration-150 hover:text-white"
                style={{ color: 'var(--accent-brass)' }}
              >
                Compare loans free
                <ArrowRight size={14} strokeWidth={2} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div
              className="p-6 sm:p-8"
              style={{ backgroundColor: 'rgba(12, 33, 26, 0.94)', border: '1px solid var(--border-dark)' }}
            >
              <div className="grid grid-cols-2 gap-6">
                {firmFacts.map((fact) => (
                  <div key={fact.label}>
                    <p className="type-heading tabular-nums" style={{ color: 'var(--accent-brass)' }}>
                      {fact.value}
                    </p>
                    <p className="mt-1 type-sm" style={{ color: 'var(--ink-on-dark-muted)' }}>
                      {fact.label}
                    </p>
                  </div>
                ))}
              </div>
              <p
                className="mt-5 pt-4 type-sm tabular-nums"
                style={{ borderTop: '1px solid var(--border-dark)', color: 'var(--ink-on-dark-muted)' }}
              >
                {siteConfig.founderName} · {siteConfig.arn}
              </p>
            </div>

            <div
              className="flex-1 p-6 sm:p-8 flex flex-col justify-between"
              style={{ backgroundColor: 'rgba(12, 33, 26, 0.94)', border: '1px solid var(--border-dark)' }}
            >
              <div>
                <div
                  className="flex items-baseline justify-between gap-4 pb-3"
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
                    className="type-sm font-semibold inline-flex items-center gap-1 transition-colors duration-150 hover:text-white"
                    style={{ color: 'var(--accent-brass)' }}
                  >
                    View all
                    <ArrowRight size={14} strokeWidth={2} />
                  </a>
                </div>

                <div className="flex flex-col divide-y" style={{ borderColor: 'var(--border-dark)' }}>
                  {latestNotices.slice(0, 3).map((item) => (
                    <a
                      key={item.id}
                      href="#notifications"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('notifications');
                      }}
                      className="py-3.5 block group"
                      style={{ borderColor: 'var(--border-dark)' }}
                    >
                      <p className="type-sm tabular-nums" style={{ color: 'var(--accent-brass)' }}>
                        {item.date} · {item.authority}
                      </p>
                      <p className="mt-0.5 type-sm font-semibold group-hover:underline" style={{ color: 'var(--ink-on-dark)' }}>
                        {item.title}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomePage;

import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Banknote,
  Building2,
  Compass,
  Landmark,
  Linkedin,
  Mail,
  PieChart,
  ShieldCheck,
} from 'lucide-react';
import { HeroAtmosphere } from '../../shared/ui/ArchitecturalVisual';
import { siteConfig } from '../../shared/config/siteConfig';
import type { SectionId } from '../../shared/types/routes';
import { fetchNotifications, notifications, type FinanceNotification } from '../notifications';
import { CompoundingSection } from './CompoundingSection';

interface HomePageProps {
  onNavigate: (section: SectionId) => void;
}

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
  { label: 'Qualification', value: 'CA (ICAI)' },
  { label: 'Current role', value: 'Partner' },
  { label: 'Prior experience', value: 'EY · 3+ yrs' },
  { label: 'Platform partner', value: 'FundsIndia' },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [latestNotices, setLatestNotices] = useState<FinanceNotification[]>(() =>
    notifications.slice(0, 3)
  );
  const [noticesSource, setNoticesSource] = useState<'demo' | 'live'>('demo');

  useEffect(() => {
    let active = true;
    fetchNotifications().then((res) => {
      if (!active) return;
      setLatestNotices(res.items.slice(0, 3));
      setNoticesSource(res.source);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-36 pb-16 sm:pt-44 sm:pb-20"
      style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
    >
      <HeroAtmosphere />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mx-auto max-w-[920px] text-center">
          <span
            className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full"
            style={{
              backgroundColor: 'rgba(78, 93, 240, 0.08)',
              border: '1px solid rgba(78, 93, 240, 0.2)',
              color: 'var(--accent-navy)',
            }}
          >
            {siteConfig.founderName} · {siteConfig.founderCredential}
          </span>

          <h1 className="mt-5 type-hero hero-rise" style={{ color: 'var(--ink)' }}>
            Grow your wealth{' '}
            <span className="text-sky-gradient">beyond banking</span>
          </h1>
          <p className="hero-rise-delay mx-auto mt-5 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
            Right products for your wealth and risk profile — mutual funds, insurance, bonds, FDs, PMS/AIF, Smallcase, and goal planning powered by FundsIndia.
          </p>

          <div className="hero-rise-delay mt-8 flex flex-wrap justify-center gap-3.5">
            <button type="button" onClick={() => onNavigate('markets')} className="btn-primary-light">
              View market pulse
              <ArrowRight size={18} strokeWidth={2} />
            </button>
            <button type="button" onClick={() => onNavigate('products')} className="btn-outline-navy px-5 min-h-[2.75rem]">
              Explore products
            </button>
          </div>

          <div
            className="hero-rise-delay mt-6 flex flex-wrap justify-center gap-6 type-sm tabular-nums"
            style={{ color: 'var(--ink-muted)' }}
          >
            <a href={`mailto:${siteConfig.contactEmail}`} className="inline-flex items-center gap-1.5 font-medium hover:text-[#0158a7] transition-colors duration-150">
              <Mail size={14} strokeWidth={1.75} style={{ color: 'var(--accent)' }} />
              {siteConfig.contactEmail}
            </a>
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium hover:text-[#0158a7] transition-colors duration-150"
            >
              <Linkedin size={14} strokeWidth={1.75} style={{ color: 'var(--accent)' }} />
              LinkedIn · {siteConfig.founderLocation}
            </a>
          </div>
        </div>

        {/* Clean HDFC SKY-inspired trust KPI row */}
        <div className="hero-rise-delay mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {firmFacts.map((fact) => (
            <div key={fact.label} className="sky-card p-5 text-center">
              <p className="text-2xl sm:text-3xl font-extrabold tabular-nums text-sky-gradient">
                {fact.value}
              </p>
              <p className="mt-1 text-xs sm:text-sm font-semibold" style={{ color: 'var(--ink-muted)' }}>
                {fact.label}
              </p>
            </div>
          ))}
        </div>

        {/* 25-year compounding & why-choose-us visual showcase (above Core offerings & Market updates) */}
        <div className="hero-rise-delay mt-6">
          <CompoundingSection onNavigate={onNavigate} />
        </div>

        {/* 12-column modern bento stage: Core services (7) + Market Updates that Matter (5) */}
        <div className="hero-rise-delay mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7 sky-card p-6 sm:p-8 flex flex-col">
            <div
              className="flex items-baseline justify-between gap-4 pb-4"
              style={{ borderBottom: '1px solid var(--border)' }}
            >
              <h2 className="type-body font-bold" style={{ color: 'var(--ink)' }}>
                Core offerings
              </h2>
              <a
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('products');
                }}
                className="type-sm font-bold inline-flex items-center gap-1 transition-colors duration-150 hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                All products
                <ArrowRight size={14} strokeWidth={2} />
              </a>
            </div>

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-x-8">
              {coreServices.map(({ name, desc, Icon }, idx) => {
                const isLastMobile = idx === coreServices.length - 1;
                const isLastRowDesktop = idx >= coreServices.length - 2;
                return (
                  <article
                    key={name}
                    className={`py-5 flex items-start gap-3.5 ${isLastMobile ? '' : 'border-b'} ${isLastRowDesktop ? 'sm:border-b-0' : 'sm:border-b'}`}
                    style={{ borderColor: 'rgba(48, 70, 89, 0.1)' }}
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                      style={{
                        background: 'linear-gradient(135deg, rgba(36, 43, 110, 0.08), rgba(78, 93, 240, 0.14))',
                        color: 'var(--accent-navy)',
                      }}
                    >
                      <Icon size={18} strokeWidth={1.9} />
                    </span>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold" style={{ color: 'var(--ink)' }}>
                        {name}
                      </h3>
                      <p className="mt-1 type-sm" style={{ color: 'var(--ink-muted)' }}>
                        {desc}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div
              className="mt-2 pt-4 flex flex-wrap items-center justify-between gap-3 type-sm"
              style={{ borderTop: '1px solid var(--border)', color: 'var(--ink-muted)' }}
            >
              <span>Platform partner: FundsIndia · Pan-India</span>
              <a
                href="https://frm.finfinity.co.in/?utm_campaign=111000"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold inline-flex items-center gap-1 hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                Compare loans free
                <ArrowRight size={14} strokeWidth={2} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 sky-card p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div
                className="flex items-baseline justify-between gap-4 pb-4"
                style={{ borderBottom: '1px solid var(--border)' }}
              >
                <h2 className="type-body font-bold inline-flex items-center gap-2" style={{ color: 'var(--ink)' }}>
                  Market updates that matter
                  <span
                    className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded"
                    style={{
                      backgroundColor: noticesSource === 'live' ? 'rgba(0, 107, 4, 0.1)' : 'rgba(78, 93, 240, 0.1)',
                      color: noticesSource === 'live' ? 'var(--gain)' : 'var(--accent-navy)',
                    }}
                  >
                    {noticesSource === 'live' ? 'Live' : 'Sample'}
                  </span>
                </h2>
                <a
                  href="#notifications"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('notifications');
                  }}
                  className="type-sm font-bold inline-flex items-center gap-1 hover:underline"
                  style={{ color: 'var(--accent)' }}
                >
                  View all
                  <ArrowRight size={14} strokeWidth={2} />
                </a>
              </div>

              <div className="flex flex-col divide-y" style={{ borderColor: 'rgba(48, 70, 89, 0.1)' }}>
                {latestNotices.map((item) => (
                  <a
                    key={item.id}
                    href="#notifications"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('notifications');
                    }}
                    className="py-4 block group"
                    style={{ borderColor: 'rgba(48, 70, 89, 0.1)' }}
                  >
                    <p
                      className="text-xs font-bold uppercase tracking-wider tabular-nums"
                      style={{ color: 'var(--accent)' }}
                    >
                      {item.authority} · {item.date}
                    </p>
                    <p
                      className="mt-1 type-sm font-bold group-hover:text-[#0158a7] transition-colors"
                      style={{ color: 'var(--ink)' }}
                    >
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {item.summary}
                    </p>
                  </a>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('markets')}
              className="btn-outline-navy mt-4 w-full"
            >
              Open share market pulse
              <ArrowRight size={15} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomePage;

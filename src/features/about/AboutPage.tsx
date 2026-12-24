import {
  Activity,
  Compass,
  Headphones,
  KeyRound,
  Lock,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { GovernanceVisual } from '../../shared/ui/ArchitecturalVisual';
import { siteConfig } from '../../shared/config/siteConfig';
import type { SectionId } from '../../shared/types/routes';
import { keyFeatures, partnerFacts, whyChooseUs } from './data';

const featureIcons = {
  login: KeyRound,
  'multi-platform': Smartphone,
  updates: Activity,
  insights: Compass,
  trust: ShieldCheck,
};

const chooseIcons = [UserCheck, Headphones, Lock, RefreshCw];

export function AboutPage({ onNavigate }: { onNavigate: (section: SectionId) => void }) {
  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6">
            <h2 className="type-heading" style={{ color: 'var(--ink)' }}>
              Founded by Komal Sharma for smarter wealth creation
            </h2>
            <p className="mt-4 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
              Incorporated in 2021, Neev Wealth Creators is led by {siteConfig.founderName}, AMFI Registered Mutual Fund Distributor ({siteConfig.arn}) and IRDAI-certified Insurance consultant with over 12 years of experience in financial services.
            </p>
            <p className="mt-4 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
              With over 500 satisfied clients across India and abroad, we partner with Prudent FundzBazar (present across 34 states and 600+ cities) to combine personal advisory guidance with convenient web and mobile portfolio access.
            </p>
            <p
              className="mt-5 pl-4 type-body font-semibold"
              style={{ borderLeft: '2px solid var(--accent)', color: 'var(--ink)' }}
            >
              Our vision: {siteConfig.vision}
            </p>
          </div>
          <div className="lg:col-span-6">
            <GovernanceVisual />
          </div>
        </div>

        {/* 5 Key Features with matching lucide-react icons */}
        <section className="mt-20">
          <h3 className="type-heading" style={{ color: 'var(--ink)' }}>
            Key features
          </h3>
          <div
            className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10"
            style={{ borderTop: '1px solid var(--border)' }}
          >
            {keyFeatures.map((item) => {
              const Icon = featureIcons[item.id as keyof typeof featureIcons] ?? Sparkles;
              return (
                <div key={item.id} className="py-8" style={{ borderBottom: '1px solid var(--border)' }}>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 items-center justify-center"
                    style={{
                      backgroundColor: 'var(--surface-subtle)',
                      border: '1px solid var(--border)',
                      color: 'var(--accent)',
                      borderRadius: '2px',
                    }}
                  >
                    <Icon size={18} strokeWidth={1.75} />
                  </span>
                  <h4 className="mt-4 type-body font-bold" style={{ color: 'var(--ink)' }}>
                    {item.title}
                  </h4>
                  <p className="mt-2 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="mt-20">
          <h3 className="type-heading" style={{ color: 'var(--ink)' }}>
            Why choose Neev Wealth Creators
          </h3>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {whyChooseUs.map((item, idx) => {
              const Icon = chooseIcons[idx];
              return (
                <div
                  key={item.title}
                  className="p-6"
                  style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
                >
                  <Icon size={20} strokeWidth={1.75} style={{ color: 'var(--accent)' }} />
                  <h4 className="mt-4 type-body font-bold" style={{ color: 'var(--ink)' }}>
                    {item.title}
                  </h4>
                  <p className="mt-2 type-sm" style={{ color: 'var(--ink-muted)' }}>
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Platform Partner credentials */}
        <section className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div>
              <h3 className="type-heading" style={{ color: 'var(--ink)' }}>
                Technology platform partner
              </h3>
              <p className="mt-3 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
                Powered by {siteConfig.platformPartner.name}, giving clients reliable paperless execution, consolidated statements, and pan-India distribution support.
              </p>
            </div>
            <button type="button" onClick={() => onNavigate('contact')} className="btn-primary self-start sm:self-auto">
              Contact Komal Sharma
            </button>
          </div>

          <div
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6 py-8"
            style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
          >
            {partnerFacts.map((fact) => (
              <div key={fact.label}>
                <p className="type-sm" style={{ color: 'var(--ink-muted)' }}>
                  {fact.label}
                </p>
                <p className="mt-1 type-body font-bold tabular-nums" style={{ color: 'var(--ink)' }}>
                  {fact.value}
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

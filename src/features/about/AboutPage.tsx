import {
  CheckCircle2,
  ExternalLink,
  Headphones,
  Lock,
  RefreshCw,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import { siteConfig } from '../../shared/config/siteConfig';
import type { SectionId } from '../../shared/types/routes';
import { firmProfile, fundsIndiaPartner, whyChooseUs } from './data';

const chooseIcons = [UserCheck, Headphones, Lock, RefreshCw];

export function AboutPage() {
  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* About Us overview + Credentials & Regulatory Disclosure */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7">
            <span
              className="inline-flex items-center px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full"
              style={{
                backgroundColor: 'rgba(78, 93, 240, 0.08)',
                border: '1px solid rgba(78, 93, 240, 0.2)',
                color: 'var(--accent-navy)',
              }}
            >
              {firmProfile.eyebrow} · {siteConfig.arn}
            </span>

            <h2 className="mt-4 type-heading" style={{ color: 'var(--ink)' }}>
              Building Long-Term Investor Relationships{' '}
              <span className="text-sky-gradient">Since {siteConfig.established}</span>
            </h2>

            <p className="mt-4 type-body prose-measure" style={{ color: 'var(--ink)' }}>
              Established in 2016, <strong>SJ INVESTMENTS</strong> is an AMFI-registered Mutual Fund Distributor engaged in the distribution of mutual fund products and providing associated investor servicing facilities.
            </p>
            <p className="mt-3 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
              Over the years, the firm has built relationships with more than{' '}
              <strong style={{ color: 'var(--ink)' }}>125 clients</strong>.
            </p>
            <p className="mt-3 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
              {firmProfile.approach}
            </p>

            <h3 className="mt-7 type-body font-bold" style={{ color: 'var(--surface-ink)' }}>
              {firmProfile.activitiesHeading}
            </h3>
            <ul className="mt-3 list-none p-0 m-0 flex flex-col gap-2.5">
              {firmProfile.activities.map((activity) => (
                <li
                  key={activity}
                  className="flex items-start gap-2.5 type-sm sm:type-body prose-measure"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  <CheckCircle2
                    size={17}
                    strokeWidth={2}
                    className="mt-1 shrink-0"
                    style={{ color: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                  <span>{activity}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
              {firmProfile.closing}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Credentials card */}
            <article className="sky-card p-6 sm:p-7">
              <h3 className="text-base font-extrabold" style={{ color: 'var(--surface-ink)' }}>
                Our Credentials
              </h3>

              <dl
                className="m-0 mt-4 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4"
                style={{ borderTop: '1px solid var(--border)' }}
              >
                {firmProfile.credentials.map((cred) => (
                  <div
                    key={cred.label}
                    className={cred.label === 'AMFI Registration' ? 'sm:col-span-2' : ''}
                  >
                    <dt className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-subtle)' }}>
                      {cred.label}
                    </dt>
                    <dd
                      className="m-0 mt-1 text-xl sm:text-2xl font-extrabold tabular-nums text-sky-gradient"
                    >
                      {cred.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <p
                className="mt-5 pt-4 text-xs italic leading-relaxed"
                style={{ borderTop: '1px solid var(--border)', color: 'var(--ink-subtle)' }}
              >
                {firmProfile.credentialsNote}
              </p>
            </article>

            {/* Important Regulatory Disclosure */}
            <aside
              aria-label={firmProfile.disclosureHeading}
              className="rounded-xl p-6 border border-l-4"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
                borderLeftColor: 'var(--accent-navy)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div className="flex items-center gap-2">
                <ShieldAlert
                  size={18}
                  strokeWidth={2}
                  style={{ color: 'var(--accent-navy)' }}
                  aria-hidden="true"
                />
                <h3 className="text-sm sm:text-base font-extrabold" style={{ color: 'var(--surface-ink)' }}>
                  {firmProfile.disclosureHeading}
                </h3>
              </div>
              <div className="mt-3 flex flex-col gap-2.5 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                {firmProfile.disclosureParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </aside>
          </div>
        </div>

        {/* Our Story & Our Purpose */}
        <section className="mt-16 sky-card p-7 sm:p-10">
          <div className="max-w-[78ch]">
            <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              {firmProfile.storyLabel}
            </p>
            <h3 className="mt-2 type-heading" style={{ color: 'var(--surface-ink)' }}>
              {firmProfile.storyHeading}
            </h3>

            <div className="mt-5 flex flex-col gap-4 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
              {firmProfile.storyParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <blockquote
              className="mt-7 pl-5 py-1 m-0 type-body sm:text-lg font-extrabold"
              style={{
                borderLeft: '3.5px solid var(--accent-indigo)',
                color: 'var(--surface-ink)',
              }}
            >
              {firmProfile.storyQuote}
            </blockquote>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="mt-20">
          <h3 className="type-heading" style={{ color: 'var(--ink)' }}>
            Why choose {siteConfig.brandName}
          </h3>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {whyChooseUs.map((item, idx) => {
              const Icon = chooseIcons[idx];
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-xl"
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
      </div>
    </div>
  );
}

export function TechnologyPlatformSection({
  onNavigate,
}: {
  onNavigate: (section: SectionId) => void;
}) {
  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Platform Partner credentials */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div>
              <h3 className="type-heading" style={{ color: 'var(--ink)' }}>
                Technology platform partner
              </h3>
              <p className="mt-3 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
                Powered by {fundsIndiaPartner.name} ({fundsIndiaPartner.legalName}), giving clients paperless execution, consolidated statements, and digital portfolio tracking.
              </p>
            </div>
            <button type="button" onClick={() => onNavigate('contact')} className="btn-primary self-start sm:self-auto">
              Get in touch
            </button>
          </div>

          <article className="mt-10 sky-card p-6 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-[65ch]">
                <h4 className="text-lg font-extrabold" style={{ color: 'var(--surface-ink)' }}>
                  {fundsIndiaPartner.name}
                </h4>
                <p className="mt-0.5 text-xs font-semibold" style={{ color: 'var(--ink-subtle)' }}>
                  {fundsIndiaPartner.legalName}
                </p>
                <p className="mt-3 type-sm" style={{ color: 'var(--ink-muted)' }}>
                  {fundsIndiaPartner.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <a
                  href={fundsIndiaPartner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-light"
                >
                  Visit FundsIndia
                  <ExternalLink size={15} strokeWidth={2} />
                </a>
                <a
                  href={siteConfig.partnerLoginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-navy min-h-[2.75rem]"
                >
                  Client sign in
                  <ExternalLink size={14} strokeWidth={2} />
                </a>
              </div>
            </div>

            <dl
              className="m-0 mt-6 pt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-4"
              style={{ borderTop: '1px solid var(--border)' }}
            >
              {fundsIndiaPartner.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs font-medium" style={{ color: 'var(--ink-subtle)' }}>
                    {fact.label}
                  </dt>
                  <dd className="m-0 mt-0.5 text-sm font-bold tabular-nums" style={{ color: 'var(--ink)' }}>
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        </section>
      </div>
    </div>
  );
}

export default AboutPage;

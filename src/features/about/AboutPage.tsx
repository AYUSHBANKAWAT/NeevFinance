import { useState } from 'react';
import {
  Briefcase,
  ExternalLink,
  GraduationCap,
  Headphones,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  RefreshCw,
  UserCheck,
} from 'lucide-react';
import { siteConfig } from '../../shared/config/siteConfig';
import type { SectionId } from '../../shared/types/routes';
import { fundsIndiaPartner, leaderProfile, whyChooseUs } from './data';

const chooseIcons = [UserCheck, Headphones, Lock, RefreshCw];

export function AboutPage({ onNavigate }: { onNavigate: (section: SectionId) => void }) {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Narrative & direct profile links */}
          <div className="lg:col-span-6">
            <h2 className="type-heading" style={{ color: 'var(--ink)' }}>
              Led by {leaderProfile.name},{' '}
              <span className="text-sky-gradient">{leaderProfile.headline}</span>
            </h2>
            <p className="mt-4 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
              {leaderProfile.bio}
            </p>
            <p className="mt-4 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
              {leaderProfile.industryNote} Qualified from {leaderProfile.education}.
            </p>
            <p
              className="mt-5 pl-4 type-body font-semibold"
              style={{ borderLeft: '2.5px solid var(--accent)', color: 'var(--ink)' }}
            >
              Our vision: {siteConfig.vision}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={leaderProfile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-light"
              >
                <Linkedin size={17} strokeWidth={2} />
                View LinkedIn profile
                <ExternalLink size={15} strokeWidth={2} />
              </a>
              <a
                href={`mailto:${leaderProfile.email}`}
                className="btn-outline-navy px-4 min-h-[2.75rem]"
              >
                <Mail size={16} strokeWidth={1.9} />
                {leaderProfile.email}
              </a>
            </div>
          </div>

          {/* Clean LinkedIn profile summary card */}
          <div className="lg:col-span-6">
            <article className="sky-card p-6 sm:p-8">
              <div
                className="flex flex-wrap items-center gap-4 pb-5"
                style={{ borderBottom: '1px solid var(--border)' }}
              >
                {photoFailed ? (
                  <span
                    aria-hidden="true"
                    className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-lg font-extrabold tracking-tight text-white"
                    style={{ background: 'var(--cta-gradient)' }}
                  >
                    {leaderProfile.initials}
                  </span>
                ) : (
                  <span
                    className="inline-flex h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-[#e6ebf5]"
                    style={{ backgroundColor: 'var(--surface-subtle)' }}
                  >
                    <img
                      src={leaderProfile.photoUrl}
                      alt={leaderProfile.name}
                      width={64}
                      height={64}
                      onError={() => setPhotoFailed(true)}
                      className="h-full w-full object-cover object-top scale-[1.14] origin-right"
                    />
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-extrabold" style={{ color: 'var(--surface-ink)' }}>
                    {leaderProfile.name}
                  </h3>
                  <p className="type-sm font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    {leaderProfile.headline}
                  </p>
                  <p
                    className="mt-1 inline-flex items-center gap-1 text-xs font-medium"
                    style={{ color: 'var(--ink-subtle)' }}
                  >
                    <MapPin size={13} strokeWidth={2} aria-hidden="true" />
                    {leaderProfile.location}
                  </p>
                </div>
              </div>

              {/* Experience timeline */}
              <div className="mt-5">
                <h4
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
                  style={{ color: 'var(--accent)' }}
                >
                  <Briefcase size={14} strokeWidth={2} aria-hidden="true" />
                  Experience
                </h4>
                <ol className="mt-3 list-none p-0 m-0 flex flex-col gap-4">
                  {leaderProfile.experience.map((exp) => (
                    <li
                      key={`${exp.company}-${exp.role}`}
                      className="pl-4 relative"
                      style={{ borderLeft: '2px solid var(--border)' }}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full"
                        style={{
                          backgroundColor: exp.current ? 'var(--accent-indigo)' : '#94a3b8',
                        }}
                      />
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-bold" style={{ color: 'var(--ink)' }}>
                          {exp.role}{' '}
                          <span className="font-semibold" style={{ color: 'var(--ink-muted)' }}>
                            · {exp.company}
                          </span>
                        </p>
                        {exp.current && (
                          <span
                            className="text-[11px] font-bold px-2 py-0.5 rounded-full"
                            style={{
                              backgroundColor: 'rgba(78, 93, 240, 0.1)',
                              color: 'var(--accent-navy)',
                            }}
                          >
                            Present
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs font-medium tabular-nums" style={{ color: 'var(--ink-subtle)' }}>
                        {exp.period}
                      </p>
                      <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                        {exp.meta}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Education */}
              <div
                className="mt-5 pt-4 flex items-start gap-2.5"
                style={{ borderTop: '1px solid var(--border)' }}
              >
                <GraduationCap
                  size={17}
                  strokeWidth={1.9}
                  className="mt-0.5 shrink-0"
                  style={{ color: 'var(--accent-navy)' }}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ink-subtle)' }}>
                    Education
                  </p>
                  <p className="text-sm font-bold mt-0.5" style={{ color: 'var(--ink)' }}>
                    {leaderProfile.education}
                  </p>
                </div>
              </div>

              {/* Key skills */}
              <div className="mt-4 flex flex-wrap gap-2">
                {leaderProfile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 text-xs font-semibold rounded-md"
                    style={{
                      backgroundColor: 'var(--surface-subtle)',
                      border: '1px solid var(--border)',
                      color: 'var(--ink)',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>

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

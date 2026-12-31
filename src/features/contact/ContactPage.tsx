import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
} from 'lucide-react';
import { envConfig } from '../../shared/config/env';
import { leaderProfile } from '../about/data';
import { offices } from './data';
import { submitInquiryToGoogleForm } from './googleFormService';

type SubmitOutcome = 'submitted' | 'unconfigured' | null;

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [topic, setTopic] = useState('Mutual funds and SIP');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitOutcome, setSubmitOutcome] = useState<SubmitOutcome>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const isGoogleFormReady = Boolean(envConfig.googleForm);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setSubmitError(null);

    const result = await submitInquiryToGoogleForm({
      name,
      email,
      mobile,
      topic,
      message,
      honeypot,
    });

    setSubmitting(false);

    if (result.status === 'error') {
      setSubmitError(result.error);
      return;
    }

    setSubmitOutcome(result.status);
  };

  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="type-heading" style={{ color: 'var(--ink)' }}>
              Get in touch with us
            </h2>
            <p className="mt-4 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
              Reach {leaderProfile.name} directly for mutual funds, insurance reviews, fixed deposits, bonds, PMS/AIF, Smallcase, or goal-based financial planning.
              {isGoogleFormReady
                ? ' Submissions are recorded securely via Google Forms.'
                : ' Google Form endpoint is not configured yet, so submitting logs a local on-screen confirmation.'}
            </p>

            <div className="mt-8 pt-6 flex flex-col gap-4 type-body" style={{ borderTop: '1px solid var(--border)' }}>
              <div className="flex items-start gap-3">
                <MapPin size={18} strokeWidth={1.75} className="mt-1 shrink-0" style={{ color: 'var(--accent)' }} />
                <div>
                  <p className="font-semibold" style={{ color: 'var(--ink)' }}>
                    {leaderProfile.name} · {leaderProfile.headline}
                  </p>
                  <p className="type-sm mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                    Partner, Mittal Pankaj &amp; Co · {leaderProfile.location}
                  </p>
                </div>
              </div>
              <a
                href={`mailto:${leaderProfile.email}`}
                className="flex items-center gap-3 hover:underline"
                style={{ color: 'var(--ink)' }}
              >
                <Mail size={18} strokeWidth={1.75} className="shrink-0" style={{ color: 'var(--accent)' }} />
                <span>{leaderProfile.email}</span>
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={leaderProfile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 type-sm font-semibold transition-[border-color,color] duration-150 hover:border-[#0158a7]"
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  color: 'var(--ink)',
                  borderRadius: '8px',
                }}
              >
                <Linkedin size={16} strokeWidth={1.9} style={{ color: 'var(--accent)' }} />
                <span>Connect on LinkedIn</span>
                <ExternalLink size={14} strokeWidth={1.9} style={{ color: 'var(--ink-muted)' }} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="p-6 sm:p-8" style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px' }}>
              {submitOutcome ? (
                <div className="py-6" aria-live="polite">
                  <CheckCircle2 size={28} strokeWidth={1.75} style={{ color: 'var(--accent)' }} />
                  <h3 className="mt-4 type-heading" style={{ color: 'var(--ink)' }}>
                    {submitOutcome === 'submitted' ? 'Inquiry sent' : 'Inquiry captured locally'}
                  </h3>
                  <p className="mt-3 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
                    {submitOutcome === 'submitted' ? (
                      <>
                        Thank you, {name}. Your {topic.toLowerCase()} inquiry has been sent to our Google Form. You can also email{' '}
                      </>
                    ) : (
                      <>
                        Thank you, {name}. Google Form settings are not connected yet, so this {topic.toLowerCase()} inquiry stayed in this session. You can email{' '}
                      </>
                    )}
                    <a href={`mailto:${leaderProfile.email}`} className="font-semibold underline" style={{ color: 'var(--accent)' }}>
                      {leaderProfile.email}
                    </a>{' '}
                    or connect with {leaderProfile.name} on LinkedIn.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitOutcome(null);
                      setSubmitError(null);
                      setName('');
                      setEmail('');
                      setMobile('');
                      setMessage('');
                      setHoneypot('');
                    }}
                    className="btn-primary mt-6"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {/* Hidden honeypot field to deter simple automated spam */}
                  <div
                    aria-hidden="true"
                    style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}
                  >
                    <label htmlFor="contact-website">Leave this field blank</label>
                    <input
                      id="contact-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg px-3.5 py-3 type-sm"
                      style={{
                        backgroundColor: 'rgba(195, 17, 17, 0.06)',
                        border: '1px solid rgba(195, 17, 17, 0.25)',
                        color: 'var(--loss)',
                      }}
                    >
                      <AlertCircle size={17} strokeWidth={2} className="mt-0.5 shrink-0" />
                      <span>
                        {submitError}{' '}
                        <a href={`mailto:${leaderProfile.email}`} className="font-semibold underline">
                          {leaderProfile.email}
                        </a>
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block type-sm font-semibold mb-1.5" style={{ color: 'var(--ink)' }}>
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        maxLength={100}
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="w-full px-3.5 py-2.5 type-body"
                        style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--ink)', borderRadius: '6px' }}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block type-sm font-semibold mb-1.5" style={{ color: 'var(--ink)' }}>
                        Your email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={150}
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter email"
                        className="w-full px-3.5 py-2.5 type-body"
                        style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--ink)', borderRadius: '6px' }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-mobile" className="block type-sm font-semibold mb-1.5" style={{ color: 'var(--ink)' }}>
                        Your mobile number
                      </label>
                      <input
                        id="contact-mobile"
                        type="tel"
                        required
                        inputMode="tel"
                        maxLength={15}
                        pattern="[+0-9\s\-]{10,15}"
                        title="Enter a valid 10 to 15 digit phone number"
                        autoComplete="tel"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full px-3.5 py-2.5 type-body tabular-nums"
                        style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--ink)', borderRadius: '6px' }}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-topic" className="block type-sm font-semibold mb-1.5" style={{ color: 'var(--ink)' }}>
                        Inquiry topic
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-3.5 py-2.5 type-body cursor-pointer"
                        style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--ink)', borderRadius: '6px' }}
                      >
                        <option>Mutual funds and SIP</option>
                        <option>Insurance review</option>
                        <option>Fixed deposits, bonds and LiquiLoans</option>
                        <option>PMS, AIF and Smallcase</option>
                        <option>Tax optimization and financial planning</option>
                        <option>Auditing and assurance</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block type-sm font-semibold mb-1.5" style={{ color: 'var(--ink)' }}>
                      Your message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      maxLength={2000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your financial goal or product question."
                      className="w-full px-3.5 py-2.5 type-body resize-y"
                      style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--ink)', borderRadius: '6px' }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary self-start disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {submitting && <Loader2 size={17} strokeWidth={2} className="animate-spin" aria-hidden="true" />}
                    {submitting ? 'Submitting...' : 'Submit inquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <section className="mt-20">
          <h3 className="type-heading" style={{ color: 'var(--ink)' }}>
            Practice and platform partner details
          </h3>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-10" style={{ borderTop: '1px solid var(--border)' }}>
            {offices.map((office) => (
              <address key={office.city} className="py-8 not-italic flex flex-col justify-between" style={{ borderBottom: '1px solid var(--border)' }}>
                <div>
                  <p className="type-body font-bold" style={{ color: 'var(--ink)' }}>{office.city}</p>
                  <p className="type-sm font-medium mt-0.5" style={{ color: 'var(--accent)' }}>{office.role}</p>
                  <p className="mt-3 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>{office.address}</p>
                </div>
                <div className="mt-4 flex flex-col gap-1 type-sm tabular-nums" style={{ color: 'var(--ink)' }}>
                  {office.phone && <span>{office.phone}</span>}
                  <a href={`mailto:${office.email}`} className="hover:underline w-fit" style={{ color: 'var(--ink)' }}>
                    {office.email}
                  </a>
                  {office.linkHref && office.linkLabel && (
                    <a
                      href={office.linkHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold w-fit hover:underline mt-0.5"
                      style={{ color: 'var(--accent)' }}
                    >
                      {office.linkLabel}
                      <ExternalLink size={13} strokeWidth={2} />
                    </a>
                  )}
                </div>
              </address>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default ContactPage;

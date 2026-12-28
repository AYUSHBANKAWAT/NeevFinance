import { useState } from 'react';
import {
  CheckCircle2,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { siteConfig } from '../../shared/config/siteConfig';
import { offices } from './data';

const socialIcons = {
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
};

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [topic, setTopic] = useState('Mutual funds and SIP');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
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
              Reach Komal Sharma directly for mutual funds, insurance reviews, fixed deposits, bonds, PMS/AIF, Smallcase, or goal-based financial planning. In this read-only build, submitting logs an instant on-screen confirmation.
            </p>

            <div className="mt-8 pt-6 flex flex-col gap-4 type-body" style={{ borderTop: '1px solid var(--border)' }}>
              <div className="flex items-start gap-3">
                <MapPin size={18} strokeWidth={1.75} className="mt-1 shrink-0" style={{ color: 'var(--accent)' }} />
                <span style={{ color: 'var(--ink-muted)' }}>{siteConfig.headquarters}</span>
              </div>
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-3 tabular-nums hover:underline"
                style={{ color: 'var(--ink)' }}
              >
                <Phone size={18} strokeWidth={1.75} className="shrink-0" style={{ color: 'var(--accent)' }} />
                <span>{siteConfig.phone}</span>
              </a>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="flex items-center gap-3 hover:underline"
                style={{ color: 'var(--ink)' }}
              >
                <Mail size={18} strokeWidth={1.75} className="shrink-0" style={{ color: 'var(--accent)' }} />
                <span>{siteConfig.contactEmail}</span>
              </a>
            </div>

            <div className="mt-7 flex items-center gap-3">
              {siteConfig.socials.map((social) => {
                const Icon = socialIcons[social.label as keyof typeof socialIcons];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex items-center gap-2 px-3.5 py-2 type-sm font-semibold transition-[border-color,color] duration-150"
                    style={{
                      backgroundColor: 'var(--surface)',
                      border: '1px solid var(--border)',
                      color: 'var(--ink)',
                      borderRadius: '2px',
                    }}
                  >
                    <Icon size={15} strokeWidth={1.75} style={{ color: 'var(--accent)' }} />
                    <span>{social.label}</span>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="p-6 sm:p-8" style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}>
              {submitted ? (
                <div className="py-6">
                  <CheckCircle2 size={28} strokeWidth={1.75} style={{ color: 'var(--accent)' }} />
                  <h3 className="mt-4 type-heading" style={{ color: 'var(--ink)' }}>
                    Inquiry logged locally
                  </h3>
                  <p className="mt-3 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
                    Thank you, {name}. Your {topic.toLowerCase()} inquiry is captured in this session. You can also call {siteConfig.phone} or email {siteConfig.contactEmail}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMobile('');
                      setMessage('');
                    }}
                    className="btn-primary mt-6"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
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
                        style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--ink)', borderRadius: '2px' }}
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
                        style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--ink)', borderRadius: '2px' }}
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
                        style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--ink)', borderRadius: '2px' }}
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
                        style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--ink)', borderRadius: '2px' }}
                      >
                        <option>Mutual funds and SIP</option>
                        <option>Insurance review</option>
                        <option>Fixed deposits, bonds and LiquiLoans</option>
                        <option>PMS, AIF and Smallcase</option>
                        <option>Tax optimization and financial planning</option>
                        <option>Global and NRI inquiry</option>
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
                      style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--ink)', borderRadius: '2px' }}
                    />
                  </div>

                  <button type="submit" className="btn-primary self-start">
                    Submit inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <section className="mt-20">
          <h3 className="type-heading" style={{ color: 'var(--ink)' }}>
            Office and platform partner details
          </h3>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-10" style={{ borderTop: '1px solid var(--border)' }}>
            {offices.map((office) => (
              <address key={office.city} className="py-8 not-italic flex flex-col justify-between" style={{ borderBottom: '1px solid var(--border)' }}>
                <div>
                  <p className="type-body font-bold" style={{ color: 'var(--ink)' }}>{office.city}</p>
                  <p className="type-sm font-medium mt-0.5" style={{ color: 'var(--accent)' }}>{office.role}</p>
                  <p className="mt-3 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>{office.address}</p>
                </div>
                <p className="mt-4 type-sm tabular-nums" style={{ color: 'var(--ink)' }}>
                  {office.phone}
                  <br />
                  {office.email}
                </p>
              </address>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default ContactPage;

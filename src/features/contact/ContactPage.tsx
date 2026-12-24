import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../../shared/config/siteConfig';
import { offices } from './data';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General product inquiry');
  const [city, setCity] = useState('Gurugram');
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
              Contact our advisory desks
            </h2>
            <p className="mt-4 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
              Reach out with questions about product references, family office mandates, or NRI/global desk guidelines. In this read-only build, submitting the form shows an instant on-screen confirmation without sending external email.
            </p>

            <div className="mt-8 pt-6 flex flex-col gap-3 type-body" style={{ borderTop: '1px solid var(--border)' }}>
              <p>
                <span className="font-semibold">General desk:</span>{' '}
                <span style={{ color: 'var(--ink-muted)' }}>{siteConfig.contactEmail}</span>
              </p>
              <p>
                <span className="font-semibold">Global and NRI desk:</span>{' '}
                <span style={{ color: 'var(--ink-muted)' }}>{siteConfig.nriEmail}</span>
              </p>
              <p className="tabular-nums">
                <span className="font-semibold">Telephone:</span>{' '}
                <span style={{ color: 'var(--ink-muted)' }}>{siteConfig.phone}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="p-6 sm:p-8" style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}>
              {submitted ? (
                <div className="py-6">
                  <CheckCircle2 size={28} strokeWidth={1.75} style={{ color: 'var(--accent)' }} />
                  <h2 className="mt-4 type-heading" style={{ color: 'var(--ink)' }}>
                    Inquiry logged locally
                  </h2>
                  <p className="mt-3 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
                    Thank you, {name}. Your {topic.toLowerCase()} for our {city} desk is captured in this prototype session. Connect a backend API or email endpoint later to route live submissions.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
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
                        Full name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aarav Mehta"
                        className="w-full px-3.5 py-2.5 type-body"
                        style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--ink)', borderRadius: '2px' }}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block type-sm font-semibold mb-1.5" style={{ color: 'var(--ink)' }}>
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@domain.com"
                        className="w-full px-3.5 py-2.5 type-body"
                        style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--ink)', borderRadius: '2px' }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-topic" className="block type-sm font-semibold mb-1.5" style={{ color: 'var(--ink)' }}>
                        Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-3.5 py-2.5 type-body cursor-pointer"
                        style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--ink)', borderRadius: '2px' }}
                      >
                        <option>General product inquiry</option>
                        <option>Multi-family office overview</option>
                        <option>Mutual funds and SIP planning</option>
                        <option>Global and NRI desk</option>
                        <option>India finance notifications feed</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="contact-city" className="block type-sm font-semibold mb-1.5" style={{ color: 'var(--ink)' }}>
                        Preferred office
                      </label>
                      <select
                        id="contact-city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3.5 py-2.5 type-body cursor-pointer"
                        style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--ink)', borderRadius: '2px' }}
                      >
                        {offices.map((o) => (
                          <option key={o.city}>{o.city}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block type-sm font-semibold mb-1.5" style={{ color: 'var(--ink)' }}>
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share the products, goals, or regulatory topic you want to explore."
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
          <h2 className="type-heading" style={{ color: 'var(--ink)' }}>
            Regional offices across India
          </h2>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8" style={{ borderTop: '1px solid var(--border)' }}>
            {offices.map((office) => (
              <address key={office.city} className="py-7 not-italic flex flex-col justify-between" style={{ borderBottom: '1px solid var(--border)' }}>
                <div>
                  <p className="type-body font-bold" style={{ color: 'var(--ink)' }}>{office.city}</p>
                  <p className="type-sm font-medium mt-0.5" style={{ color: 'var(--accent)' }}>{office.role}</p>
                  <p className="mt-3 type-sm" style={{ color: 'var(--ink-muted)' }}>{office.address}</p>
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

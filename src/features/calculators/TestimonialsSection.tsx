import { ArrowRight, Quote } from 'lucide-react';
import type { SectionId } from '../../shared/types/routes';
import { clientTestimonials } from './testimonialsData';

interface TestimonialsSectionProps {
  onNavigate?: (section: SectionId) => void;
}

export function TestimonialsSection({ onNavigate }: TestimonialsSectionProps) {
  return (
    <section id="testimonials" className="mt-20 scroll-mt-[var(--header-height)]">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-[66ch]">
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-full"
            style={{
              backgroundColor: 'rgba(78, 93, 240, 0.1)',
              color: 'var(--accent-navy)',
            }}
          >
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: 'var(--accent-indigo)' }}
            />
            Sample stories · Illustrative
          </span>
          <h2 className="mt-3 type-heading" style={{ color: 'var(--ink)' }}>
            What clients value about{' '}
            <span className="text-sky-gradient">working with us</span>
          </h2>
          <p className="mt-3 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
            Representative client perspectives highlighting planning clarity, protection-first reviews, and responsive ongoing support.
          </p>
        </div>

        {onNavigate && (
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="btn-outline-navy self-start md:self-auto"
          >
            Book a portfolio review
            <ArrowRight size={15} strokeWidth={2} />
          </button>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
        {clientTestimonials.map((item) => (
          <figure
            key={item.id}
            className="sky-card sky-card-interactive m-0 p-6 sm:p-7 flex flex-col justify-between gap-6"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(36, 43, 110, 0.08), rgba(78, 93, 240, 0.14))',
                    color: 'var(--accent-navy)',
                  }}
                >
                  <Quote size={17} strokeWidth={2} />
                </span>
                <span
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: 'var(--accent)' }}
                >
                  {item.focusArea}
                </span>
              </div>

              <blockquote
                className="mt-4 type-body prose-measure"
                style={{ color: 'var(--ink)', margin: 0 }}
              >
                &ldquo;{item.quote}&rdquo;
              </blockquote>
            </div>

            <figcaption
              className="pt-4 flex items-center gap-3"
              style={{ borderTop: '1px solid var(--border)' }}
            >
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-extrabold tracking-wide text-white"
                style={{ background: 'var(--cta-gradient)' }}
              >
                {item.initials}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold" style={{ color: 'var(--surface-ink)' }}>
                  {item.role}
                </p>
                <p className="text-xs font-medium" style={{ color: 'var(--ink-subtle)' }}>
                  {item.location}
                </p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="mt-4 text-xs leading-relaxed" style={{ color: 'var(--ink-subtle)' }}>
        Illustrative sample wording shown for layout preview — replace with written, client-approved testimonials before publishing live. Client experiences vary and do not guarantee future performance or investment outcomes.
      </p>
    </section>
  );
}

export default TestimonialsSection;

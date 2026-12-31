export interface TestimonialItem {
  id: string;
  initials: string;
  role: string;
  location: string;
  focusArea: string;
  quote: string;
}

/**
 * Illustrative placeholder testimonials shown for layout preview.
 * Replace each entry with written, client-approved feedback before publishing live.
 * Avoid return percentages, assured-outcome claims, or unverified full names.
 */
export const clientTestimonials: readonly TestimonialItem[] = [
  {
    id: 'goal-planning',
    initials: 'SM',
    role: 'Salaried professional',
    location: 'Delhi',
    focusArea: 'Goal planning',
    quote:
      'Before our first review, my savings were scattered across separate FDs and random schemes. Mapping each SIP to specific family goals and timelines made every monthly decision calm and clear.',
  },
  {
    id: 'protection-first',
    initials: 'RK',
    role: 'Family business owners',
    location: 'Mumbai',
    focusArea: 'Protection & MF',
    quote:
      'What stood out was starting with life and health protection gaps before discussing mutual funds. Having a structured plan that balances safety with long-term goals gives our family real peace of mind.',
  },
  {
    id: 'portfolio-review',
    initials: 'NV',
    role: 'Healthcare consultant',
    location: 'Pune',
    focusArea: 'Portfolio review',
    quote:
      'One consolidated view on web and mobile saves hours every quarter. Whenever markets turn noisy, a quick check-in keeps us anchored to our time horizon instead of reacting emotionally.',
  },
  {
    id: 'nri-desk',
    initials: 'AD',
    role: 'Software architect (NRI)',
    location: 'Singapore',
    focusArea: 'NRI desk',
    quote:
      'Managing Indian mutual funds from overseas always felt paperwork-heavy. Clear KYC, NRE/NRO guidance, and responsive follow-through made staying organized from abroad straightforward.',
  },
];

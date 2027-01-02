export type SectionId =
  | 'top'
  | 'why-us'
  | 'markets'
  | 'products'
  | 'notifications'
  | 'calculators'
  | 'about'
  | 'portal'
  | 'contact';

export type RoutePath = SectionId;

export const SECTION_ORDER: readonly SectionId[] = [
  'top',
  'why-us',
  'markets',
  'products',
  'calculators',
  'about',
  'notifications',
  'portal',
  'contact',
];

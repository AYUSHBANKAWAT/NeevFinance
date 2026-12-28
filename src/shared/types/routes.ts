export type SectionId =
  | 'top'
  | 'markets'
  | 'products'
  | 'notifications'
  | 'calculators'
  | 'global'
  | 'about'
  | 'portal'
  | 'contact';

export type RoutePath = SectionId;

export const SECTION_ORDER: readonly SectionId[] = [
  'top',
  'markets',
  'products',
  'notifications',
  'calculators',
  'global',
  'about',
  'portal',
  'contact',
];

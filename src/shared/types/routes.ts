export type SectionId =
  | 'top'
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
  'products',
  'notifications',
  'calculators',
  'global',
  'about',
  'portal',
  'contact',
];

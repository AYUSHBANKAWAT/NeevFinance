export interface LeadershipProfile {
  name: string;
  title: string;
  focus: string;
  experience: string;
}

export const leadershipTeam: LeadershipProfile[] = [
  {
    name: 'Raghavendra Kulkarni',
    title: 'Managing Partner, Family Office',
    focus: 'Multi-generational wealth governance, family charters, and open-architecture asset allocation.',
    experience: '22 years in private banking and institutional asset management',
  },
  {
    name: 'Meera Deshmukh',
    title: 'Head of Research and Products',
    focus: 'Mutual fund due diligence, fixed-income credit screening, and public-market strategy notes.',
    experience: '17 years in Indian equity and debt research',
  },
  {
    name: 'Siddharth Menon',
    title: 'Director, Global India and NRI Desk',
    focus: 'Cross-border portfolios, FEMA documentation coordination, and GIFT City avenues.',
    experience: '15 years across Mumbai, Singapore, and London private client desks',
  },
  {
    name: 'Ananya Chatterjee',
    title: 'Head of Estate and Risk Continuity',
    focus: 'Private family trusts, succession coordination, and balance-sheet risk review.',
    experience: '14 years in wealth structuring and fiduciary advisory',
  },
];

export const hubCities = [
  { city: 'Gurugram', role: 'Headquarters' },
  { city: 'Mumbai', role: 'Western hub' },
  { city: 'Bengaluru', role: 'Southern hub' },
  { city: 'Chennai', role: 'Advisory desk' },
  { city: 'Hyderabad', role: 'Advisory desk' },
  { city: 'Kolkata', role: 'Eastern hub' },
  { city: 'Ahmedabad', role: 'GIFT City desk' },
  { city: 'Pune', role: 'Advisory desk' },
];

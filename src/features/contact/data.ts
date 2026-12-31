import { leaderProfile } from '../about/data';
import { siteConfig } from '../../shared/config/siteConfig';

export interface OfficeLocation {
  city: string;
  role: string;
  address: string;
  phone?: string;
  email: string;
  linkLabel?: string;
  linkHref?: string;
}

export const offices: OfficeLocation[] = [
  {
    city: leaderProfile.location,
    role: `${leaderProfile.name} · ${leaderProfile.headline}`,
    address: 'Partner, Mittal Pankaj & Co',
    email: leaderProfile.email,
    linkLabel: 'LinkedIn profile',
    linkHref: leaderProfile.linkedinUrl,
  },
  {
    city: 'Chennai',
    role: 'Platform partner (FundsIndia)',
    address: siteConfig.platformPartner.office,
    phone: siteConfig.platformPartner.phone,
    email: siteConfig.platformPartner.email,
    linkLabel: 'fundsindia.com',
    linkHref: siteConfig.platformPartner.websiteUrl,
  },
];

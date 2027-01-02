import { siteConfig } from '../../shared/config/siteConfig';

export interface OfficeLocation {
  city: string;
  role: string;
  address: string;
  phone?: string;
  email?: string;
  linkLabel?: string;
  linkHref?: string;
}

export const offices: OfficeLocation[] = [
  {
    city: siteConfig.brandName,
    role: `${siteConfig.founderCredential} (${siteConfig.arn})`,
    address: `Established ${siteConfig.established} · ${siteConfig.clientBase} (indicative, as on ${siteConfig.credentialsAsOf})`,
    linkLabel: 'View credentials & disclosure',
    linkHref: '#about',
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

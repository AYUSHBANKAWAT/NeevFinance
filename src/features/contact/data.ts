import { siteConfig } from '../../shared/config/siteConfig';

export interface OfficeLocation {
  city: string;
  role: string;
  address: string;
  phone: string;
  email: string;
}

export const offices: OfficeLocation[] = [
  {
    city: 'Thane West',
    role: 'Head office (Neev Wealth Creators)',
    address: siteConfig.headquarters,
    phone: siteConfig.phone,
    email: siteConfig.contactEmail,
  },
  {
    city: 'Ahmedabad',
    role: 'Platform partner (Prudent FundzBazar)',
    address: siteConfig.platformPartner.office,
    phone: 'Pan-India: 34 states, 600+ cities',
    email: siteConfig.platformPartner.email,
  },
];

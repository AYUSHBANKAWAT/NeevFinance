export interface OfficeLocation {
  city: string;
  role: string;
  address: string;
  phone: string;
  email: string;
}

export const offices: OfficeLocation[] = [
  { city: 'Gurugram', role: 'Headquarters', address: 'Tower B, Level 8, Golf Course Road, Sector 54, Gurugram 122002', phone: '+91 124 555 0140', email: 'gurugram@neevwealth.in' },
  { city: 'Mumbai', role: 'Western hub', address: 'One Bandra Centre, BKC, Bandra East, Mumbai 400051', phone: '+91 22 555 0182', email: 'mumbai@neevwealth.in' },
  { city: 'Bengaluru', role: 'Southern hub', address: 'Prestige Meridian, MG Road, Bengaluru 560001', phone: '+91 80 555 0194', email: 'bengaluru@neevwealth.in' },
  { city: 'Chennai', role: 'Advisory desk', address: 'Anna Salai, Nungambakkam, Chennai 600034', phone: '+91 44 555 0128', email: 'chennai@neevwealth.in' },
  { city: 'Hyderabad', role: 'Advisory desk', address: 'Financial District, Gachibowli, Hyderabad 500032', phone: '+91 40 555 0165', email: 'hyderabad@neevwealth.in' },
  { city: 'Kolkata', role: 'Eastern hub', address: 'Park Street, Mullick Bazar, Kolkata 700016', phone: '+91 33 555 0117', email: 'kolkata@neevwealth.in' },
  { city: 'Ahmedabad', role: 'GIFT City desk', address: 'SG Highway, Bodakdev, Ahmedabad 380054', phone: '+91 79 555 0171', email: 'ahmedabad@neevwealth.in' },
  { city: 'Pune', role: 'Advisory desk', address: 'Senapati Bapat Road, Shivajinagar, Pune 411016', phone: '+91 20 555 0153', email: 'pune@neevwealth.in' },
];

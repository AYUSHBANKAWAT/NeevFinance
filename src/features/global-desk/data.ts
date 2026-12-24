export interface NriGuideSection {
  id: string;
  title: string;
  summary: string;
  details: string[];
}

export const nriGuides: NriGuideSection[] = [
  {
    id: 'nre-nro',
    title: 'NRE, NRO and PIS accounts',
    summary:
      'Choose the right banking rail before investing in Indian equities, mutual funds, or fixed deposits.',
    details: [
      'NRE accounts hold overseas earnings in INR with freely repatriable principal and interest.',
      'NRO accounts receive domestic Indian income such as rent or dividends and allow repatriation up to annual regulatory limits with documentation.',
      'Portfolio Investment Scheme (PIS) approvals govern direct NSE/BSE equity participation for eligible non-residents.',
    ],
  },
  {
    id: 'gift-city',
    title: 'GIFT City and IFSC pathways',
    summary:
      'Access USD-denominated funds and India-focused structures routed through the International Financial Services Centre.',
    details: [
      'Regulated by IFSCA, offering streamlined currency flexibility for global families and returning Indians.',
      'Supports outbound global investing for eligible resident families under applicable remittance rules.',
      'Evaluate fund domicile, reporting obligations, and home-country tax treatment before entry.',
    ],
  },
  {
    id: 'tax-treaty',
    title: 'Cross-border tax coordination',
    summary:
      'Prevent double taxation and align repatriation schedules with both Indian law and country of residence.',
    details: [
      'Double Taxation Avoidance Agreement (DTAA) relief relies on timely Tax Residency Certificates and Form 10F filings.',
      'US and Canada residents face specific FATCA and AMC acceptance rules for Indian mutual funds.',
      'Advance planning helps manage TDS deductions on NRO income and property sale proceeds.',
    ],
  },
];

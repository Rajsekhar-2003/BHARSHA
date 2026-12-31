export const site = {
  name: 'Bharsa.in',
  shortName: 'Bharsa.in',
  schemeName: 'Bharosa Scheme',
  description:
    'Bharosa Scheme (also spelled Bharsa, Bharsha, Bhorsha, Vorsa or Varsha Scheme) 2027 in West Bengal: eligibility, ₹1,500–₹2,000 monthly assistance, documents, verification list and application guide. Independent Bharsa.in guide.',
  url: 'https://bharsa.in',
  officialUrl: 'https://bharsha.wb.gov.in/',
  ogImage: '/og-image.png',
  notificationNumber: '1277/DYS/IS-03/2026',
  notificationDate: '25 November 2026',
  department: 'Department of Youth Services & Sports, Government of West Bengal',
  helpline: '6292248888',
  email: 'bharsha.yss@gmail.com',
  office: 'N.S. Building (6th floor), 1, K.S. Roy Road, Kolkata 700001',
};

/**
 * Common spellings and transliterations used in Google searches for this scheme.
 * Used for user-facing explanatory copy and structured-data alternate names —
 * never as separate, duplicate pages.
 */
export const spellingVariations = [
  'Bharosa Scheme',
  'Bharsa',
  'Bharsha Scheme',
  'Bhorsha Scheme',
  'Vorsa Scheme',
  'Varsha Scheme',
  'Bharsa Prakalpa West Bengal',
  'Bharsa Prakalpa Verification List',
];

export const keywords = [
  'Bharosa Scheme',
  'Bharsa',
  'Bharsha Scheme',
  'Bhorsha Scheme',
  'Vorsa Scheme',
  'Varsha Scheme',
  'Bharsa Prakalpa West Bengal',
  'Bharsa Prakalpa Verification List',
  'Bharosa Scheme 2027',
  'Bharosa Scheme eligibility',
  'Bharosa Scheme benefits',
  'Bharosa Scheme documents',
  'Bharosa Scheme verification list',
  'Bharosa Scheme status check',
  'Bharsha WB Gov In',
  'bharsha.wb.gov.in',
  'Yuva Shakti Scheme',
  'Yuba Sathi Scheme',
  'West Bengal youth scheme',
];

export const eligibility: [string, string][] = [
  ['Permanent residence', 'You must be a permanent resident of West Bengal.'],
  ['Age 21 to 45', 'Your age must be between 21 and 45 years as on 1 January 2027.'],
  [
    'Educational qualification',
    'You must meet the applicable Madhyamik, graduation or Government ITI vocational-course condition.',
  ],
  [
    'Not employed or self-employed',
    'You must not be employed in government or private work or be self-employed.',
  ],
  ['Family applicant limit', 'A maximum of two applicants may be from the same family.'],
  [
    'Other social security schemes',
    'The notification lists exclusions for Annapurna or other State social security schemes, with an exception mentioned for certain disability pensions (such as Manabik). Verify the exact rule in the Gazette.',
  ],
  [
    'Electoral-roll condition',
    'Your name must appear in the final electoral roll published after SIR 2026, or the relevant SIR Appellate Tribunal/CAA matter must be pending.',
  ],
];

export const benefits = [
  { title: 'Madhyamik / equivalent', detail: 'For non-graduate applicants', amount: '₹1,500' },
  { title: 'Graduate', detail: 'Applicants who have completed a graduation degree', amount: '₹2,000' },
  {
    title: 'Government ITI',
    detail: 'Applicants studying or completing a vocational certificate course at a Government ITI',
    amount: '₹2,000',
  },
];

export const pages: { href: string; label: string }[] = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/eligibility/', label: 'Eligibility' },
  { href: '/benefits/', label: 'Benefits' },
  { href: '/how-it-works/', label: 'How to Apply' },
  { href: '/documents/', label: 'Documents' },
  { href: '/status-check/', label: 'Status' },
  { href: '/faq/', label: 'FAQs' },
];

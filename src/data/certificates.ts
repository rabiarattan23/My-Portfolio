import { assetUrl } from '../utils/assetUrl';

export type CertificateCategory =
  | 'All'
  | 'Finance'
  | 'Banking'
  | 'Corporate Finance'
  | 'Financial Analysis'
  | 'Excel and Analytics'
  | 'Business Management'
  | 'Professional Development';

export const certificateCategories: CertificateCategory[] = [
  'All',
  'Finance',
  'Banking',
  'Corporate Finance',
  'Financial Analysis',
  'Excel and Analytics',
  'Business Management',
  'Professional Development',
];

export interface Certificate {
  id: string;
  title: string;
  organization: string;
  completionDate: string;
  durationOrCode?: string;
  category: Exclude<CertificateCategory, 'All'>;
  secondaryCategories?: Exclude<CertificateCategory, 'All'>[];
  imageUrl?: string;
  pdfUrl?: string;
  verificationUrl?: string;
  credentialId?: string;
  description: string;
  skillsCovered?: string[];
  isPlaceholder?: boolean;
}

export const certificatesData: Certificate[] = [
  {
    id: 'financial-ratio-analysis-udemy',
    title: 'Financial Ratio Analysis: Assess Company Performance & Risk',
    organization: 'Udemy (Instructors: Excel Mojo)',
    completionDate: 'Oct 6, 2026',
    durationOrCode: '2 total hours · Ref #0004',
    category: 'Financial Analysis',
    secondaryCategories: ['Corporate Finance', 'Finance'],
    pdfUrl: assetUrl('/certificates/financial-ratio-analysis-udemy.pdf'),
    verificationUrl: 'https://ude.my/UC-7f11621a-bd46-460f-bb5e-34a68946b563',
    credentialId: 'UC-7f11621a-bd46-460f-bb5e-34a68946b563',
    description:
      'Focused training on evaluating corporate liquidity, profitability, operational efficiency, solvency, and financial risk through structured ratio interpretation.',
    skillsCovered: ['Ratio Analysis', 'Risk Assessment', 'Company Performance Evaluation'],
  },
  {
    id: 'advanced-excel-fpa',
    title: 'Advanced Excel for Financial Planning and Analysis (FP&A)',
    organization: 'LinkedIn Learning',
    completionDate: 'Nov 17, 2026',
    durationOrCode: '2 hours 54 minutes',
    category: 'Excel and Analytics',
    secondaryCategories: ['Corporate Finance', 'Financial Analysis'],
    pdfUrl: assetUrl('/certificates/advanced-excel-fpa.pdf'),
    credentialId: '38c64c0d2c7532e265494377038e5895acba55925d73d93c57b83f6a0d87d0b5',
    description:
      'Applied FP&A modeling in Microsoft Excel covering financial planning workflows, dynamic budgeting structures, variance analysis, and corporate FP&A reporting.',
    skillsCovered: ['Financial Planning & Analysis (FP&A)', 'Corporate FP&A', 'Microsoft Excel'],
  },
  {
    id: 'forecasting-financial-statements',
    title: 'Forecasting Using Financial Statements',
    organization: 'LinkedIn Learning',
    completionDate: 'Nov 17, 2026',
    durationOrCode: '2 hours 5 minutes',
    category: 'Corporate Finance',
    secondaryCategories: ['Financial Analysis', 'Finance'],
    pdfUrl: assetUrl('/certificates/forecasting-financial-statements.pdf'),
    credentialId: 'e5299eb6b896ad95174cbeecedf8c582584067a849d5dcf0cf41d53d0cf32635',
    description:
      'Structured methodology for projecting future financial performance by linking historical income statements, balance sheets, and operational drivers.',
    skillsCovered: ['Financial Forecasting', 'Financial Statement Modeling'],
  },
  {
    id: 'excel-bi-power-pivot-dax',
    title: 'Excel Business Intelligence: Power Pivot, DAX and Data Modeling',
    organization: 'LinkedIn Learning',
    completionDate: 'Nov 22, 2026',
    durationOrCode: '6 hours 56 minutes',
    category: 'Excel and Analytics',
    secondaryCategories: ['Business Management'],
    pdfUrl: assetUrl('/certificates/excel-bi-power-pivot-dax.pdf'),
    credentialId: 'db88e5ce779a4d92ccb7cc4a135363c32f168c9f090da139ab9215c35bb5401f',
    description:
      'Relational data modeling and analytical measure design in Excel Power Pivot using DAX for multi-table financial and business intelligence dashboards.',
    skillsCovered: ['DAX', 'PowerPivot', 'Data Modeling'],
  },
  {
    id: 'microsoft-power-platform-pl900',
    title: 'Microsoft Certified: Power Platform Fundamentals (PL-900) & Intro Certificate',
    organization: 'Microsoft',
    completionDate: 'May 2025 — Jul 2025 (Intro completed 8 July 2025)',
    durationOrCode: 'PL-900',
    category: 'Professional Development',
    secondaryCategories: ['Excel and Analytics', 'Business Management'],
    imageUrl: assetUrl('/certificates/microsoft-power-platform-intro.jpg'),
    description:
      'Microsoft certification validating foundational capability in Power BI data visualization, automated business workflows, and low-code analytical solutions.',
    skillsCovered: ['Power Platform Fundamentals', 'Power BI (Basic)', 'Business Process Automation'],
  },
];

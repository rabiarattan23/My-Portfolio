export interface FinanceInterest {
  id: string;
  title: string;
  tag: string;
  description: string;
  sparkline: number[];
}

export const financeInterestsData: FinanceInterest[] = [
  {
    id: 'banking-institutions',
    title: 'Banking and Financial Institutions',
    tag: 'Sector Focus',
    description: 'Credit growth dynamics, public vs. private sector lending performance, and institutional resilience.',
    sparkline: [28, 36, 42, 48, 62, 74],
  },
  {
    id: 'corporate-finance',
    title: 'Corporate Finance',
    tag: 'Core Domain',
    description: 'Financing decisions, valuation fundamentals, cost of capital optimization, and shareholder value.',
    sparkline: [32, 30, 44, 52, 61, 78],
  },
  {
    id: 'financial-markets',
    title: 'Financial Markets',
    tag: 'Market Dynamics',
    description: 'Capital market instruments, equity/debt risk pricing, and mutual fund market ecosystems.',
    sparkline: [45, 38, 55, 50, 68, 72],
  },
  {
    id: 'investment-analysis',
    title: 'Investment Analysis',
    tag: 'Analytical Focus',
    description: 'Evaluating asset performance, fundamental ratios, and disciplined risk-adjusted allocation.',
    sparkline: [22, 35, 33, 54, 63, 82],
  },
  {
    id: 'risk-management',
    title: 'Risk Management',
    tag: 'Governance',
    description: 'Identifying liquidity, solvency, and sensitivity exposures to safeguard financial stability.',
    sparkline: [60, 54, 58, 46, 52, 66],
  },
  {
    id: 'wealth-management',
    title: 'Wealth Management',
    tag: 'Advisory',
    description: 'Goal-aligned financial planning, mutual fund distribution principles, and tax-aware structuring.',
    sparkline: [26, 34, 46, 55, 67, 79],
  },
  {
    id: 'fintech',
    title: 'Financial Technology',
    tag: 'Modernization',
    description: 'Digital banking transformation, automated BI workflows, and data-driven financial tools.',
    sparkline: [18, 29, 44, 59, 73, 88],
  },
  {
    id: 'financial-forecasting',
    title: 'Financial Forecasting',
    tag: 'Quantitative',
    description: 'Time-trend modeling, regression analysis, and forward-looking three-statement projections.',
    sparkline: [30, 40, 47, 56, 65, 76],
  },
  {
    id: 'capital-structure',
    title: 'Capital Structure',
    tag: 'Valuation',
    description: 'Balancing debt-to-equity mixes, tax shields, CAPM equity costs, and WACC efficiency.',
    sparkline: [42, 48, 45, 58, 64, 71],
  },
  {
    id: 'business-strategy',
    title: 'Business Strategy',
    tag: 'Leadership',
    description: 'Translating financial insight and unit economics into competitive operational decisions.',
    sparkline: [25, 38, 50, 57, 70, 84],
  },
];

export interface VisionPillar {
  number: string;
  title: string;
  description: string;
  accent: 'cerulean' | 'red';
}

export const visionPillarsData: VisionPillar[] = [
  {
    number: '01',
    title: 'FINANCIAL EXCELLENCE',
    description:
      'Developing financial knowledge, analytical capabilities, and corporate finance understanding.',
    accent: 'cerulean',
  },
  {
    number: '02',
    title: 'STRATEGIC THINKING',
    description:
      'Understanding complex business challenges and making informed decisions.',
    accent: 'red',
  },
  {
    number: '03',
    title: 'MEANINGFUL IMPACT',
    description:
      'Contributing to organizations through financial insights, continuous learning, and responsible decision-making.',
    accent: 'cerulean',
  },
];

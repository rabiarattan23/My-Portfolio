export interface Achievement {
  id: string;
  category:
    | 'Published Research'
    | 'Business Project Achievement'
    | 'Academic & Credential Milestone'
    | 'Leadership & Event Recognition';
  title: string;
  context: string;
  timeframe: string;
  description: string;
  highlightMetric?: string;
  isEditablePlaceholder?: boolean;
}

export const achievementsData: Achievement[] = [
  {
    id: 'published-cost-of-capital-paper',
    category: 'Published Research',
    title: 'Published Research Paper — Comparative Cost of Capital Analysis',
    context: 'boAt (Imagine Marketing Limited) vs. JBL (Harman International)',
    timeframe: 'MBA Finance Research',
    description:
      'Co-prepared and contributed financial modeling, CAPM Cost of Equity estimation, pre-tax/after-tax Cost of Debt analysis, 5-year WACC comparison, and beta sensitivity analysis for a published corporate finance research study.',
    highlightMetric: 'CAPM & 5-Year WACC Study',
  },
  {
    id: 'mimo-moss-financial-leadership',
    category: 'Business Project Achievement',
    title: 'Finance Lead — Mimo & Moss Live Business Execution',
    context: 'Live Business Project · Financial Planning & Operations',
    timeframe: 'Live Business Venture',
    description:
      'Directed end-to-end budgeting, initial investment estimation, product pricing strategy, daily ledger tracking, and operational cost control for an indoor plant brand.',
    highlightMetric: '₹52,854 Revenue · ₹20,476 Profit',
  },
  {
    id: 'industry-certifications-milestone',
    category: 'Academic & Credential Milestone',
    title: 'NISM Series V-A & Microsoft Power Platform (PL-900) Certified',
    context: 'National Institute of Securities Markets & Microsoft',
    timeframe: 'May 2025 — Sep 2025',
    description:
      'Earned regulatory and technical credentials spanning mutual fund distribution frameworks, Microsoft Power Platform fundamentals, and subsequent LinkedIn Learning & Udemy certifications in FP&A, DAX, Forecasting, and Ratio Analysis.',
    highlightMetric: '5 Verified Credentials',
  },
  {
    id: 'tt-championship-coordinator-recognition',
    category: 'Leadership & Event Recognition',
    title: 'Event Coordinator — 3rd National Ranking Table Tennis Championships',
    context: 'Punjab Table Tennis Association & Lovely Professional University',
    timeframe: 'Nov 2026',
    description:
      'Awarded Certificate of Appreciation (PTTA/NRTTC26/G-014) for coordinating tournament operations, registration desk workflows, and official PTTA protocols at LPU.',
    highlightMetric: 'Certificate No. PTTA/NRTTC26/G-014',
  },
];

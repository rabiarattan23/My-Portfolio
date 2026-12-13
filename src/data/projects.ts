export type ProjectType = 'featured-business' | 'published-research' | 'ratio-analysis' | 'banking-statistics';

export interface ProjectMetric {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  accent: 'cerulean' | 'red';
  note: string;
}

export interface ProjectDocumentSlot {
  label: string;
  status: 'placeholder' | 'available';
  url?: string;
  placeholderNote: string;
}

export interface ProjectComparisonConfig {
  entityA: {
    name: string;
    subtitle: string;
    focusPoints: string[];
  };
  entityB: {
    name: string;
    subtitle: string;
    focusPoints: string[];
  };
  periods?: string[];
  categories?: {
    title: string;
    description: string;
    editableMetricsPlaceholder: string;
  }[];
}

export interface Project {
  id: string;
  number: string;
  type: ProjectType;
  title: string;
  subtitle: string;
  category: string;
  badge: string;
  badgeVariant: 'cerulean' | 'red';
  role?: string;
  timeframe?: string;
  overview: string;
  responsibilitiesTitle: string;
  responsibilities: string[];
  methodology: string[];
  technicalConcepts: string[];
  keySkills: string[];
  metrics?: ProjectMetric[];
  comparison?: ProjectComparisonConfig;
  documentSlot?: ProjectDocumentSlot;
  visualNote?: string;
}

export const projectsData: Project[] = [
  {
    id: 'mimo-and-moss',
    number: '01',
    type: 'featured-business',
    title: 'MIMO & MOSS',
    subtitle: 'Financial Planning & Business Management',
    category: 'Live Business Project',
    badge: 'LIVE BUSINESS PROJECT',
    badgeVariant: 'red',
    role: 'Finance Lead',
    overview:
      'Managed overall financial planning and business operations for Mimo & Moss, a premium indoor plant brand, with responsibilities covering budgeting, investment estimation, pricing strategies, expense monitoring, financial tracking, and profitability analysis.',
    responsibilitiesTitle: 'Key Responsibilities',
    responsibilities: [
      'Managed overall financial planning, budgeting, and investment estimation.',
      'Estimated initial investment requirements and planned fund allocation for product sourcing, packaging, and operational expenses.',
      'Monitored and controlled day-to-day business costs to maintain cost efficiency.',
      'Determined product selling prices by evaluating costs, investment, and desired profit margins.',
      'Maintained a daily financial tracker to record investments, expenses, sales, and revenue.',
      'Monitored financial performance and evaluated overall business profitability.',
    ],
    methodology: [
      'Structured initial capital estimation across sourcing, packaging, and operational heads prior to sales launch.',
      'Established unit-cost and margin-aware pricing frameworks to support sustainable brand positioning.',
      'Operated a daily ledger tracking cash outflows, inventory procurement, sales entries, and net profitability.',
    ],
    technicalConcepts: [
      'Initial Investment Estimation',
      'Budget Allocation',
      'Cost Control & Monitoring',
      'Cost-Plus & Margin Pricing',
      'Daily Financial Ledger',
      'Profitability Evaluation',
    ],
    keySkills: [
      'Financial Planning',
      'Budgeting',
      'Daily Financial Tracking',
      'Cost Control',
      'Pricing Strategy',
      'Investment Estimation',
      'Expense Management',
      'Profitability Analysis',
    ],
    metrics: [
      {
        label: 'Reported Revenue',
        value: 52854,
        prefix: '₹',
        accent: 'cerulean',
        note: 'Verified cumulative revenue recorded in daily financial tracker',
      },
      {
        label: 'Reported Profit',
        value: 20476,
        prefix: '₹',
        accent: 'red',
        note: 'Verified reported profit from operational financial tracking',
      },
    ],
    documentSlot: {
      label: 'Daily Financial Tracker / Brand Deck',
      status: 'placeholder',
      placeholderNote:
        'Editable slot in src/data/projects.ts — link an exported summary sheet or visual showcase image when ready.',
    },
  },
  {
    id: 'comparative-cost-of-capital',
    number: '02',
    type: 'published-research',
    title: 'COMPARATIVE COST OF CAPITAL ANALYSIS',
    subtitle: 'boAt (Imagine Marketing Limited) vs. JBL (Harman International)',
    category: 'Corporate Finance Research',
    badge: 'PUBLISHED RESEARCH',
    badgeVariant: 'cerulean',
    overview:
      'Conducted a comparative corporate finance study of boAt and JBL/Harman using five years of financial data to examine capital structures, financing costs, and changes in Weighted Average Cost of Capital.',
    responsibilitiesTitle: 'Research Contributions',
    responsibilities: [
      'Conducted a comparative corporate finance study using five years of financial data.',
      'Estimated Cost of Equity using the Capital Asset Pricing Model (CAPM).',
      'Calculated pre-tax and after-tax Cost of Debt.',
      'Calculated Weighted Average Cost of Capital (WACC) for both companies.',
      'Analysed capital structures, financing costs, and changes in WACC over the study period.',
      'Performed sensitivity analysis to evaluate the impact of changes in beta on Cost of Equity and WACC.',
      'Contributed to research, financial interpretation, and preparation of the published research paper.',
    ],
    methodology: [
      'Collected five years of historical financial statements and capital structure disclosures for boAt (Imagine Marketing Limited) and JBL (Harman International).',
      'Modeled Cost of Equity via CAPM (risk-free rate, beta estimation, and market risk premium) alongside pre-tax and tax-shield-adjusted Cost of Debt.',
      'Computed multi-year WACC trajectories and executed beta sensitivity stress-tests to quantify equity-risk impact.',
    ],
    technicalConcepts: [
      'CAPM',
      'Cost of Equity',
      'Cost of Debt',
      'WACC',
      'Capital Structure',
      'Sensitivity Analysis',
      'Corporate Finance',
    ],
    keySkills: [
      'Corporate Finance',
      'WACC',
      'CAPM',
      'Cost of Equity',
      'Cost of Debt',
      'Capital Structure Analysis',
      'Financial Research',
    ],
    comparison: {
      entityA: {
        name: 'boAt (Imagine Marketing Ltd.)',
        subtitle: 'Consumer Audio & Wearables · Domestic Growth Context',
        focusPoints: ['5-Year Capital Structure Review', 'CAPM Cost of Equity Estimation', 'Beta Sensitivity Modeling'],
      },
      entityB: {
        name: 'JBL (Harman International)',
        subtitle: 'Global Audio Subsidiary · International Benchmark',
        focusPoints: ['Pre-Tax & After-Tax Debt Costing', '5-Year WACC Progression', 'Comparative Financing Cost Study'],
      },
    },
    documentSlot: {
      label: 'Published Paper PDF / Publication Link',
      status: 'placeholder',
      placeholderNote:
        'Publication link & PDF placeholder — add journal name, DOI, publication date, or PDF path in src/data/projects.ts once provided.',
    },
  },
  {
    id: 'financial-ratio-analysis',
    number: '03',
    type: 'ratio-analysis',
    title: 'FINANCIAL RATIO ANALYSIS & COMPETITOR COMPARISON',
    subtitle: 'Biofil Chemicals & Pharmaceuticals Ltd. vs. Ipca Laboratories Ltd.',
    category: 'Comparative Financial Analysis',
    badge: 'FINANCIAL STATEMENT ANALYSIS',
    badgeVariant: 'cerulean',
    timeframe: 'FY 2023–24 · FY 2024–25 · FY 2025–26',
    overview:
      'Conducted a comparative financial analysis of two pharmaceutical companies using their financial statements for FY 2023–24, FY 2024–25, and FY 2025–26.',
    responsibilitiesTitle: 'Analytical Scope & Contributions',
    responsibilities: [
      'Conducted comparative financial analysis using company financial statements.',
      'Calculated key Liquidity Ratios.',
      'Calculated Profitability Ratios.',
      'Calculated Solvency Ratios.',
      'Analysed company balance sheets and financial statements.',
      'Performed detailed interpretation of financial ratios to evaluate financial health and performance.',
      'Compared financial performance and identified strengths and weaknesses.',
      'Provided recommendations based on analytical findings.',
    ],
    methodology: [
      'Standardized three fiscal years of balance sheets and income statements (FY 2023–24 to FY 2025–26) for peer comparability.',
      'Evaluated short-term obligations (Liquidity), operational efficiency and earnings quality (Profitability), and long-term leverage resilience (Solvency).',
      'Synthesized strengths, weaknesses, and strategic recommendations anchored strictly in computed financial statement evidence.',
    ],
    technicalConcepts: [
      'Liquidity Analysis',
      'Profitability Analysis',
      'Solvency Analysis',
      'Balance Sheet Review',
      '3-Year Trend Benchmarking',
      'Strategic Recommendations',
    ],
    keySkills: [
      'Financial Statement Analysis',
      'Ratio Analysis',
      'Balance Sheet Analysis',
      'Financial Interpretation',
      'Comparative Analysis',
    ],
    comparison: {
      entityA: {
        name: 'Biofil Chemicals & Pharmaceuticals Ltd.',
        subtitle: 'Pharmaceutical Peer A · FY 2023–24 to FY 2025–26',
        focusPoints: ['Balance Sheet Structure', '3-Year Ratio Extraction', 'Strengths & Risk Factors'],
      },
      entityB: {
        name: 'Ipca Laboratories Ltd.',
        subtitle: 'Pharmaceutical Peer B · FY 2023–24 to FY 2025–26',
        focusPoints: ['Peer Benchmarking', 'Multi-Period Financial Health', 'Comparative Performance'],
      },
      periods: ['FY 2023–24', 'FY 2024–25', 'FY 2025–26'],
      categories: [
        {
          title: 'LIQUIDITY ANALYSIS',
          description: 'Short-term working capital coverage and immediate obligation readiness across all three fiscal years.',
          editableMetricsPlaceholder: 'Evaluated short-term obligations and working capital position across FY 2023–24, FY 2024–25, and FY 2025–26.',
        },
        {
          title: 'PROFITABILITY ANALYSIS',
          description: 'Operating margin, return efficiency, and earnings generation comparison between Biofil and Ipca.',
          editableMetricsPlaceholder: 'Assessed earnings efficiency, operating margins, and comparative financial returns across the three-year study.',
        },
        {
          title: 'SOLVENCY ANALYSIS',
          description: 'Long-term debt structure, capital gearing, and interest coverage evaluation over the 3-year window.',
          editableMetricsPlaceholder: 'Examined capital leverage, long-term financial stability, and balance sheet resilience for both peers.',
        },
      ],
    },
    documentSlot: {
      label: 'Financial Comparison Workbook / Report',
      status: 'placeholder',
      placeholderNote:
        'Editable slot in src/data/projects.ts — attach the verified ratio workbook or executive report PDF when supplied.',
    },
  },
  {
    id: 'banking-statistical-research',
    number: '04',
    type: 'banking-statistics',
    title: 'STATISTICAL ANALYSIS & FINANCIAL FORECASTING OF BANKING SECTOR',
    subtitle: 'Loans & Advances Performance of Public Sector Banks Compared with Private Sector Banks in India (2021–2025)',
    category: 'Banking Research and Statistical Analysis',
    badge: 'BANKING ANALYTICS',
    badgeVariant: 'red',
    timeframe: '2021 — 2025',
    overview:
      'Performed comprehensive statistical analysis of public and private sector banking data using Microsoft Excel to examine relationships between banking variables and estimate future banking credit trends.',
    responsibilitiesTitle: 'Statistical & Analytical Contributions',
    responsibilities: [
      'Performed comprehensive statistical analysis of public and private sector banking data using Microsoft Excel.',
      'Conducted correlation analysis to examine relationships between banking variables.',
      'Performed regression analysis to investigate statistical relationships.',
      'Applied time-trend analysis.',
      'Used forecasting techniques to estimate future banking credit trends.',
      'Developed Excel dashboards, charts, and data visualisations to present statistical findings.',
      'Interpreted analytical results to evaluate banking-sector performance and support data-driven conclusions.',
    ],
    methodology: [
      'Compiled 2021–2025 Loans & Advances performance data across Indian Public Sector Banks (PSBs) and Private Sector Banks (PVBs).',
      'Executed correlation matrices, linear regression models, and time-trend decompositions in Microsoft Excel.',
      'Built executive Excel dashboards and visual charts to communicate credit growth trajectories and sector comparisons.',
    ],
    technicalConcepts: [
      'Correlation Analysis',
      'Regression Analysis',
      'Time-Trend Analysis',
      'Financial Forecasting',
      'Statistical Interpretation',
      'Data Visualisation',
    ],
    keySkills: [
      'Advanced Excel',
      'Statistical Analysis',
      'Correlation',
      'Regression',
      'Financial Forecasting',
      'Dashboard Development',
      'Data Visualisation',
    ],
    comparison: {
      entityA: {
        name: 'Public Sector Banks (India)',
        subtitle: 'Loans & Advances Dataset · 2021–2025',
        focusPoints: ['Credit Portfolio Trajectory', 'Regression & Trend Evaluation', 'Forecasting Baseline'],
      },
      entityB: {
        name: 'Private Sector Banks (India)',
        subtitle: 'Loans & Advances Dataset · 2021–2025',
        focusPoints: ['Comparative Credit Expansion', 'Variable Correlation Testing', 'Excel Dashboard Reporting'],
      },
      periods: ['2021', '2022', '2023', '2024', '2025'],
    },
    documentSlot: {
      label: 'Excel Dashboard Screenshots / Statistical Workbook',
      status: 'placeholder',
      placeholderNote:
        'Space reserved for Excel dashboard captures and verified statistical output tables — editable in src/data/projects.ts.',
    },
  },
];

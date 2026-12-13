export interface SkillCategory {
  id: string;
  title: string;
  accent: 'cerulean' | 'red';
  summary: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'finance-banking',
    title: 'FINANCE & BANKING',
    accent: 'cerulean',
    summary: 'Core financial theory, corporate valuation frameworks, regulatory foundations, and banking principles.',
    skills: [
      'Financial Management',
      'Financial Statement Analysis',
      'Ratio Analysis',
      'Corporate Finance',
      'Banking Fundamentals',
      'Financial Planning',
      'Investment Fundamentals',
      'Risk Management',
      'Financial Markets',
      'Capital Budgeting',
      'Taxation & Tax Planning',
      'Mutual Fund & Investment Concepts',
      'Company Law Fundamentals',
    ],
  },
  {
    id: 'analytical-technical',
    title: 'ANALYTICAL & TECHNICAL',
    accent: 'red',
    summary: 'Spreadsheet modeling, statistical inference, data visualization, and business intelligence tooling.',
    skills: [
      'Microsoft Excel',
      'Statistical Analysis',
      'Correlation Analysis',
      'Regression Analysis',
      'Financial Forecasting',
      'Dashboard Development',
      'Data Visualisation',
      'Power BI (Basic)',
      'Power Pivot & DAX',
      'Microsoft PowerPoint',
      'Microsoft Word',
    ],
  },
  {
    id: 'management',
    title: 'MANAGEMENT',
    accent: 'cerulean',
    summary: 'Operational execution, resource allocation, pricing discipline, and collaborative decision-making.',
    skills: [
      'Business Management',
      'Strategic Thinking',
      'Budgeting',
      'Cost Control',
      'Decision Making',
      'Team Collaboration',
      'Problem Solving',
    ],
  },
  {
    id: 'professional',
    title: 'PROFESSIONAL',
    accent: 'red',
    summary: 'Executive communication, structured synthesis, and continuous self-driven skill expansion.',
    skills: [
      'Communication',
      'Presentation',
      'Critical Thinking',
      'Time Management',
      'Adaptability',
      'Continuous Learning',
    ],
  },
];

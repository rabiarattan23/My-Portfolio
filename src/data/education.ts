export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: 'Currently Pursuing' | 'Completed';
  specialization?: string;
  scoreOrGrade?: string;
  coursework: string[];
  achievements: string[];
  additionalQualificationNote?: string;
  isCurrent?: boolean;
}

export const educationEntries: EducationEntry[] = [
  {
    id: 'mba-lpu',
    degree: 'Master of Business Administration (MBA)',
    institution: 'Lovely Professional University',
    location: 'Phagwara, Punjab, India',
    period: '2026 — Present',
    status: 'Currently Pursuing',
    specialization: 'Finance and Banking',
    isCurrent: true,
    coursework: [
      'Corporate Finance',
      'Financial Management',
      'Banking & Financial Markets',
      'Financial Statement & Ratio Analysis',
      'Statistical Analysis & Business Research',
    ],
    achievements: [
      'Authored comparative corporate finance research on boAt vs. JBL/Harman (WACC & CAPM).',
      'Served as Finance Lead for the Mimo & Moss live business project.',
      'Served as Event Coordinator for the 3rd National Ranking Table Tennis Championships (LPU).',
    ],
    additionalQualificationNote:
      'Currently pursuing postgraduate management studies focused on banking, corporate finance, and investment analysis.',
  },
  {
    id: 'bcom-dav',
    degree: 'Bachelor of Commerce (B.Com)',
    institution: 'DAV College',
    location: 'Jalandhar, Punjab, India',
    period: '2023 — 2026',
    status: 'Completed',
    specialization: 'Commerce, Taxation & Company Law',
    scoreOrGrade: 'CGPA: 6.56',
    coursework: [
      'Financial Accounting',
      'Taxation & Tax Planning',
      'Company Law Fundamentals',
      'Financial Planning Concepts',
    ],
    achievements: [
      'Completed NISM Series V-A: Mutual Fund Distributors Examination and Microsoft PL-900 alongside undergraduate studies.',
    ],
  },
  {
    id: 'senior-secondary',
    degree: 'Senior Secondary (Class XII — Commerce)',
    institution: 'Innocent Heart Public School',
    location: 'Jalandhar, Punjab, India',
    period: '2021 — 2023',
    status: 'Completed',
    scoreOrGrade: 'Percentage: 83.5%',
    coursework: ['Accountancy', 'Business Studies', 'Economics'],
    achievements: [],
  },
  {
    id: 'secondary',
    degree: 'Secondary School (Class X)',
    institution: "St. Joseph's Convent School",
    location: 'Jalandhar, Punjab, India',
    period: '2020 — 2021',
    status: 'Completed',
    scoreOrGrade: 'Percentage: 87%',
    coursework: [],
    achievements: [],
  },
];

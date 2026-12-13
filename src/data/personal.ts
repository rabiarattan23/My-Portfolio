import { assetUrl } from '../utils/assetUrl';

export interface PersonalInfo {
  fullName: string;
  firstName: string;
  lastName: string;
  monogram: string;
  degree: string;
  university: string;
  location: string;
  specialization: string;
  email: string;
  linkedinUrl: string;
  linkedinHandle: string;
  professionalTitle: string;
  professionalObjective: string;
  heroTopLabel: string;
  heroSubtitleLine1: string;
  heroSubtitleLine2: string;
  heroIntroduction: string;
  heroDetails: string[];
  aboutHeadline: string;
  aboutParagraphs: string[];
  aboutFocusAreas: string[];
  profileImage: {
    src: string;
    alt: string;
    caption: string;
  };
  resume: {
    isAvailable: boolean;
    filePath: string;
    fileName: string;
    lastUpdatedLabel: string;
    summaryNote: string;
  };
  footerTagline: string;
}

export const personalData: PersonalInfo = {
  fullName: 'Rabia Rattan',
  firstName: 'RABIA',
  lastName: 'RATTAN.',
  monogram: 'RR.',
  degree: 'Master of Business Administration (MBA)',
  university: 'Lovely Professional University',
  location: 'Punjab, India',
  specialization: 'Finance and Banking',
  email: 'rabiarattan213@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/rabiarattan2310',
  linkedinHandle: 'linkedin.com/in/rabiarattan2310',
  professionalTitle: 'MBA Student | Finance & Banking | Aspiring Financial Professional',
  professionalObjective:
    'To build a successful career in finance and banking by combining financial knowledge, analytical thinking, strategic decision-making, and business management skills to create meaningful organizational impact.',
  heroTopLabel: 'PERSONAL PORTFOLIO · 2026',
  heroSubtitleLine1: 'MBA STUDENT',
  heroSubtitleLine2: 'FINANCE & BANKING',
  heroIntroduction:
    'Exploring finance, understanding business, and transforming analytical insights into meaningful impact.',
  heroDetails: [
    'MBA — Lovely Professional University',
    'Finance and Banking Specialization',
    'Punjab, India',
  ],
  aboutHeadline: 'MORE THAN JUST A DEGREE.',
  aboutParagraphs: [
    'I am a finance postgraduate pursuing a Master of Business Administration (MBA) with a specialization in Finance and Banking at Lovely Professional University (LPU), Punjab, India, building on an academic foundation in Commerce from DAV College, Jalandhar.',
    'My academic and practical focus centers on financial management, banking and financial markets, corporate finance, financial statement analysis, and statistical research. Whether estimating cost of capital using CAPM and WACC, comparing corporate balance sheets, analyzing banking sector credit trends, or managing real-world budgeting and pricing as Finance Lead, I approach every problem with structured analytical rigor.',
    'Driven by continuous learning and professional development—from NISM mutual fund regulations and financial ratio analysis to Excel FP&A, Power Pivot, DAX, and financial statement forecasting—I aim to contribute strategic thinking and disciplined financial insight to forward-looking financial institutions and corporate teams.',
  ],
  aboutFocusAreas: [
    'Academic Journey in Commerce & MBA Finance',
    'Financial Management & Corporate Finance',
    'Banking & Financial Markets',
    'Financial Statement & Ratio Analysis',
    'Statistical Research & Forecasting',
    'Business Management & Strategic Thinking',
    'Continuous Learning & Certifications',
  ],
  profileImage: {
    // Replace /images/rabia-rattan-profile.jpg in public/images/ to update the portrait
    src: assetUrl('/images/rabia-rattan-profile.jpg'),
    alt: 'Rabia Rattan — MBA Finance and Banking Student at Lovely Professional University',
    caption: 'Rabia Rattan · MBA (Finance & Banking)',
  },
  resume: {
    // Set isAvailable: true when public/documents/Rabia-Rattan-CV.pdf is present
    isAvailable: true,
    filePath: assetUrl('/documents/Rabia-Rattan-CV.pdf'),
    fileName: 'Rabia-Rattan-Resume.pdf',
    lastUpdatedLabel: 'Updated Academic & Professional CV (PDF)',
    summaryNote:
      'Includes verified academic credentials (MBA at LPU, B.Com at DAV College), all four MBA finance & banking projects, leadership experience, certifications, and core analytical competencies.',
  },
  footerTagline: 'Building knowledge. Creating value. Shaping possibilities.',
};

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const navigationItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'certificates', label: 'Certificates', href: '#certificates' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

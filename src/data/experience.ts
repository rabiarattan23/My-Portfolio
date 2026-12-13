import { assetUrl } from '../utils/assetUrl';

export interface ExperienceEntry {
  id: string;
  type: 'Live Business Project' | 'Internship' | 'Leadership Position' | 'Volunteering & Student Activities';
  role: string;
  organization: string;
  period: string;
  summary: string;
  highlights: string[];
  linkedProjectId?: string;
  certificatePdfUrl?: string;
  certificateTitle?: string;
  certificateNumber?: string;
  isPlaceholder?: boolean;
}

export const experienceData: ExperienceEntry[] = [
  {
    id: 'exp-mimo-moss',
    type: 'Live Business Project',
    role: 'Finance Lead',
    organization: 'Mimo & Moss (Indoor Plant Brand)',
    period: 'Live Business Project',
    summary:
      'Led financial planning, initial investment estimation, pricing strategy, daily expense/revenue tracking, and profitability evaluation in a real-world commercial venture.',
    highlights: [
      'Estimated initial capital allocation across sourcing, packaging, and day-to-day operations.',
      'Maintained a daily financial tracker recording investments, expenses, sales, and ₹52,854 in reported revenue with ₹20,476 reported profit.',
      'Evaluated unit cost structures and profit margins to establish sustainable selling prices.',
    ],
    linkedProjectId: 'mimo-and-moss',
  },
  {
    id: 'exp-tt-event-coordinator',
    type: 'Leadership Position',
    role: 'Event Coordinator | 3rd National Table Tennis Championship (LPU)',
    organization: 'USC Club & Lovely Professional University · Punjab Table Tennis Association',
    period: '14 Nov — 21 Nov 2026',
    summary:
      'Co-organized with the USC Club at Lovely Professional University. Managed daily on-ground tournament operations and led registration desk duties for incoming athletes and officials. Actively liaised with representatives from the Punjab Table Tennis Association to coordinate protocols and build lasting professional connections within the state sports network.',
    highlights: [
      'Co-organized national-level championship logistics with the USC Club at Shanti Devi Mittal Indoor Stadium, Lovely Professional University, under the aegis of the Table Tennis Federation of India.',
      'Managed daily on-ground tournament operations and led registration desk coordination for incoming athletes and officials.',
      'Liaised directly with Punjab Table Tennis Association (PTTA) representatives to align event protocols and strengthen state sports network relationships.',
    ],
    certificatePdfUrl: assetUrl('/documents/Event-Coordinator-Table-Tennis-2026.pdf'),
    certificateTitle: 'Certificate of Appreciation — 3rd National Ranking Table Tennis Championships 2026',
    certificateNumber: 'PTTA/NRTTC26/G-014',
  },
];

import { Certification, Education } from './model';

export const education = [
  {
    degree: 'Engineering Degree in Computer Science, Big Data Specialization',
    school: 'ISEN Lille',
    period: { start: '2019', end: '2023' },
    description: 'Graduate School of Engineering in High Technologies and Digital',
    courses: [
      'Innovation Management',
      'Databases',
      'Statistics',
      'Java',
      'Python',
      'Data Reporting (R Language)',
      'Artificial Intelligence',
      'Project Management',
      'Signal Analysis',
      'Metaheuristics',
    ],
  },
] as const satisfies readonly Education[];

export const certifications = [
  {
    title: 'B2 First - Score 164',
    issuer: 'Cambridge English',
    date: '2021-06',
  },
] as const satisfies readonly Certification[];

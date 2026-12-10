import { Experience } from './model';

export const experiences = [
  {
    role: 'Data/AI Engineer',
    company: 'Maxxing',
    city: 'Lille',
    period: { start: '2023-09', end: 'present' },
    highlights: [
      'Responsible for creating the data platform and AI projects.',
      'Migration of the Fabric data platform to Kubernetes with Spark, Airflow, MLflow, and Duckdb in Python.',
      'Prototyping a data platform on Microsoft Fabric to leverage AI and BI (Delta Lake, Spark, Data Architecture, FastAPI, Python, Docker).',
      'Implementation of LLMs to enhance the Maxxing tool usage (Langchain, Openai, PGVector).',
      'Integration of new features into the existing codebase (Angular, PHP, PostgreSQL).',
      'Mentoring an AI apprentice.',
    ],
  },
  {
    role: 'Data Science/AI Engineer (Apprentice)',
    company: 'Maxxing',
    city: 'Lille',
    period: { start: '2022-08', end: '2023-09' },
    highlights: [
      'Designed and implemented an automatic customer segmentation tool for various retail client topologies.',
      'Drafted dashboard functionality for the tool.',
      'Conducted scientific literature review on customer segmentation and clustering algorithms (Chart.js, Angular).',
      'Implemented a customer segmentation tool (Python, Scikit-learn, Pandas, Docker, Azure).',
    ],
  },
  {
    role: 'Data Engineer (Intern)',
    company: 'Inflyter',
    city: 'London',
    period: { start: '2022-05', end: '2022-07' },
    highlights: [
      'Supervised the implementation of a Customer Data Platform across the entire Inflyter platform.',
      'Integrated the Segment CDP (Symfony PHP, JS/PHP, Java) and data visualization (Mixpanel).',
    ],
  },
] as const satisfies readonly Experience[];

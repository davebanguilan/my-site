export interface Job {
  years: string;
  company: string;
  role: string;
  summary: string;
  tools: string;
}

// Newest first.
export const jobs: Job[] = [
  {
    years: '2024 to now',
    company: 'Accenture',
    role: 'Lead Software Engineer',
    summary:
      'Own UI architecture and reviews while still shipping code. Introduced UI unit testing and took coverage from 0 to 37% in two months. Built AI skills that cut analysis from about a week to 16 hours.',
    tools: 'Ext JS, UI architecture, AI tooling',
  },
  {
    years: '2023 to 2024',
    company: 'Procter & Gamble',
    role: 'Sales IT Manager, Data Engineer',
    summary:
      'Led the move of sales data into an Azure data lake with no loss of availability, cutting setup and recurring costs by around 80%. Managed the L1 support team for sensitive transaction data.',
    tools: 'Azure Databricks, Blob Storage, Power BI',
  },
  {
    years: '2022 to 2023',
    company: 'RS2',
    role: 'Software Engineer',
    summary:
      'First mobile developer on a white-label banking app for iOS and Android. Delivered phase one in six weeks, with transfers, bills payment and QR Ph, then moved the whole backend from ColdFusion to Spring Boot.',
    tools: 'Ionic, Angular, Spring Boot',
  },
  {
    years: '2021 to 2022',
    company: 'YouSource',
    role: 'Software Engineer',
    summary:
      'Built the interface of a fleet tracking app used by about 62 delivery drivers across five companies, including routes with several stops. Ran automated builds and deployment.',
    tools: 'Angular, Ionic, Firebase, Azure DevOps',
  },
];

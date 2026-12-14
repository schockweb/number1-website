// Portfolio entries shown in the "Previous work" section of the home page.
// These are placeholders: replace each one with a real project.
export type WorkItem = {
  title: string;
  client: string;
  category: 'Legacy systems' | 'Custom website';
  summary: string;
  tags: string[];
  link?: string;
  placeholder?: boolean;
};

export const work: WorkItem[] = [
  {
    title: 'Project title',
    client: 'Client name',
    category: 'Legacy systems',
    summary: 'Short description of the legacy system, what was redesigned or rebuilt, and the result for the company.',
    tags: ['System design', 'Migration'],
    placeholder: true,
  },
  {
    title: 'Project title',
    client: 'Client name',
    category: 'Custom website',
    summary: 'Short description of the website, who it was built for, and what it does.',
    tags: ['Design', 'Development'],
    placeholder: true,
  },
  {
    title: 'Project title',
    client: 'Client name',
    category: 'Legacy systems',
    summary: 'Short description of the integration or internal tool built alongside an existing system.',
    tags: ['Integration', 'Internal tools'],
    placeholder: true,
  },
];

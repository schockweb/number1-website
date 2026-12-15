// Portfolio entries shown in the "Previous work" section of the home page.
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
    title: 'Website, online ordering and catering quotes',
    client: 'Wa Zen, a Japanese restaurant group with five kitchens in Gauteng',
    category: 'Custom website',
    summary: 'Designed and built the restaurant group’s website: the full menu with online ordering, a catering quote builder that shows the cost before anyone calls, the founder’s story, and a store finder with hours and delivery areas.',
    tags: ['Website design', 'Development', 'Online ordering', 'Catering quotes'],
  },
  {
    title: 'Digital patient report forms',
    client: 'EMS Medical Claims Administrators',
    category: 'Legacy systems',
    summary: 'Replaced paper patient report forms with a web app that ambulance crews fill in on their phones. Each form is checked as it is captured, so complete, readable records reach the office instead of handwritten paper.',
    tags: ['System design', 'Paper to digital', 'Mobile web app'],
  },
  {
    title: 'Website, service campaign and promo film',
    client: 'Evolution Medical, a medical and wellness company in Johannesburg',
    category: 'Custom website',
    summary: 'Built the company’s website and designed a campaign for each of its eight services on one system, from event standby to frail care, so every post reads as the same company. Finished with a 90-second promo film.',
    tags: ['Website build', 'Campaign design', 'Social media', 'Promo film'],
  },
];

export interface MagazineIssue {
  id: string;
  title: string;
  edition: string;
  coverImage: string;
  description: string;
  isDownloaded?: boolean;
}

export const ISSUES: MagazineIssue[] = [
  {
    id: '84',
    title: 'BRUTALIST REVIVAL',
    edition: 'Edition No. 42 — Winter',
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000',
    description: 'An exploration of structural honesty in the late work of Marcel Breuer.',
  },
  {
    id: '83',
    title: 'SUSTAINABLE GLASS',
    edition: 'Summer Edition 2024',
    coverImage: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&q=80&w=1000',
    description: 'Minimalist interior of a glass house in a forest at twilight.',
  },
  {
    id: '82',
    title: 'THE WHITE CURVE',
    edition: 'Spring Edition 2024',
    coverImage: 'https://images.unsplash.com/photo-1518005020250-675f0f0fd174?auto=format&fit=crop&q=80&w=1000',
    description: 'Modern spiral staircase in a white museum gallery.',
    isDownloaded: true,
  },
  {
    id: '81',
    title: 'BRICK & VOID',
    edition: 'Issue #82',
    coverImage: 'https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?auto=format&fit=crop&q=80&w=1000',
    description: 'Abstract architectural close up of textured brick walls.',
  },
];

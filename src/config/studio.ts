export const studio = {
  name: 'White Pen Studios',
  tagline: ['Worlds begin', 'on paper.'],
  introduction:
    'White Pen Studios makes games about curious places, quiet details, and stories you can step inside.',
  motion: true,
  mark: '/branding/quill.svg',
  social: '/branding/daybreak.svg',
  art: {
    image: '/branding/daybreak.svg',
    title: 'Daybreak over a jade river',
    width: 1440,
    height: 670,
    alt: 'A coral sun rises above violet and jade mountains. Blossoms hang over the river.',
    credit: 'An original vector landscape for White Pen Studios.',
  },
  nav: [
    { href: '/games/', label: 'Games' },
    { href: '/about/', label: 'Studio' },
    { href: '/blog/', label: 'Journal' },
    { href: '/contact/', label: 'Contact' },
  ],
};
export interface Destination {
  name: string;
  icon: string;
  kind: string;
  description: string;
  url: string | null;
  enabled: boolean;
}
export const destinations: Destination[] = [
  {
    name: 'Patreon',
    icon: '/branding/services/patreon.png',
    kind: 'Recurring membership',
    description: 'A monthly way to support the studio’s creative work.',
    url: 'https://patreon.com/WhitePenStudios',
    enabled: false,
  },
  {
    name: 'Ko-fi',
    icon: '/branding/services/kofi.png',
    kind: 'One-time tip',
    description:
      'A place for a single contribution when the studio opens its tip jar.',
    url: null,
    enabled: false,
  },
  {
    name: 'itch.io',
    icon: '/branding/services/itchdotio.png',
    kind: 'Game discovery',
    description: 'A future home for browsing studio releases.',
    url: null,
    enabled: false,
  },
];
export const legalNames = {
  'privacy-policy': 'Privacy',
  'terms-of-service': 'Terms of use',
  copyright: 'Copyright & credits',
} as const;

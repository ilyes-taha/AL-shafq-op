export const site = {
  name: 'SHAFAQ',
  nameArabic: 'شفق',
  tagline: 'Before the Lights Fade',
  taglineArabic: 'قبل أن تخبو الأنوار',
  description:
    'Independent fashion archive of vintage-inspired neckties, contrast-stitched denim jackets and tailored denim pants.',
  contactEmail: 'hello@shafaq.studio',
  privacyUpdated: '21 December 2026',
};

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Collections', to: '/collections' },
  { label: 'About', to: '/about' },
];

export const footerNavigation = [
  ...navigation,
  { label: 'Privacy Policy', to: '/privacy-policy' },
];

export default site;

// ONE place for site-wide settings. Edit this file before launch.
const clientId = (import.meta.env.PUBLIC_ADSENSE_CLIENT as string | undefined) ?? '';

export const site = {
  name: 'BrainBoost',
  tagline: 'Free brain games and puzzles',
  description:
    'Free brain games with hints and full explanations: hidden number and letter puzzles, logic puzzles, memory games, spot the difference and brain teasers.',
  // Put your real contact email here. Leave empty until you have one: nothing fake is shown.
  contactEmail: '',
  // Name shown in legal pages. Leave empty to use the site name.
  ownerName: '',
  legalUpdated: '2026-12-12',
  ogImage: '/og-default.png',
  adsense: {
    // Set PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX in your environment AFTER Google approves the site.
    clientId,
    enabled: clientId.startsWith('ca-pub-'),
    // Create ad units in AdSense, then paste each unit's slot ID here.
    slots: { home: '', category: '', puzzle: '' },
    // Show dashed placeholder boxes while developing (never in production builds).
    showPlaceholdersInDev: true,
  },
} as const;

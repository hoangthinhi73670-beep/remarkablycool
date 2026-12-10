/**
 * Homepage configuration (generated per site)
 */
export const homepageConfig = {
  modules: {
    hero: true,
    featured: true,
    destinations: true,
    timeline: true,
    guides: true,
    latest: true,
    newsletter: true,
  },

  limits: {
    hero: 3,
    featured: 3,
    destinations: 6,
    guides: 4,
    itineraries: 6,
    latest: 9,
    timelineItems: 7,
  },

  categoryMapping: {
    destinations: ["top-gifts","gadget"],
    guides: ["gift-guide","occasion"],
  },

  autoDetection: {
    itineraryKeywords: ['itinerary', 'day trip', 'plan', 'checklist'],
    priceKeywords: ['price', 'deal', 'comparison', 'tracker'],
    guideKeywords: ['guide', 'how to', 'tips', 'tutorial'],
  },

  copy: {
    heroSubtitle: 'Gifts Worth Giving',
    heroFallbackDescription: 'Gift ideas and gadget finds for people who have everything.',
    heroCtaText: 'Find Something Cool',

    featuredEyebrow: 'Found',
    featuredTitle: 'Remarkably Cool This Week',

    destinationsEyebrow: 'Picked',
    destinationsTitle: 'Top Gift Picks',
    destinationsSubtitle: 'Our favourite finds, budget to premium',

    guidesEyebrow: 'Occasions',
    guidesTitle: 'Gift Guides',

    latestEyebrow: 'Fresh',
    latestTitle: 'Latest Finds',

    emptyStateTitle: 'Unboxing Something Good',
    emptyStateDescription: 'Fresh gift finds are being unwrapped right now.',

    newsletterTitle: 'Find Cooler Gifts',
    newsletterDescription: 'Fresh gift ideas for people who have everything',
  },
};

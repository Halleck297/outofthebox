/**
 * Static Guide Data
 *
 * Edit this file to add, update, or remove guides.
 * No CMS needed - just update and redeploy.
 */

export interface Guide {
  id: string;
  name: string;
  slug: string;
  tagline?: string;
  shortBio: string;
  fullBio: string[];  // Array of paragraphs
  guidingStyle?: string[];  // Array of paragraphs
  portrait: {
    src: string;  // Path relative to /public or external URL
    alt: string;
  };
  territories: string[];  // Territory slugs
  languages: Array<{
    language: string;
    proficiency: 'native' | 'fluent' | 'conversational';
  }>;
  experiences: string[];  // Experience slugs (linked from Sanity)
  testimonials?: Array<{
    quote: string;
    author?: string;
    location?: string;
  }>;
  featured: boolean;
  order: number;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  subclaim: string;
  socialLinks: {
    instagram?: string;
    facebook?: string;
    email?: string;
  };
  // Homepage
  heroImage?: string;
  introHeading: string;
  introText: string[];
  tuscanyFocusHeading: string;
  tuscanyFocusText: string[];
  tuscanyFocusImage?: string;
  homeCTAHeading: string;
  homeCTAText: string;
  // Collective page
  collectiveIntro: string[];
  collectivePhilosophy: string[];
  collectiveValues: Array<{ title: string; description: string }>;
  collectiveSelection: string[];
  founderNote: string[];
  // Manifesto
  manifesto: string[];
  // Contact
  contactIntro: string[];
  contactExpectations: string;
  // SEO
  defaultDescription: string;
}

// ============================================
// SITE SETTINGS - Edit these values
// ============================================

export const siteSettings: SiteSettings = {
  siteName: 'OutOfTheBox Tours',
  tagline: "You don't choose a tour. You choose who walks with you.",
  subclaim: 'A curated collective of local guides creating authentic, out-of-the-box travel experiences.',

  socialLinks: {
    instagram: 'https://instagram.com/outoftheboxtours',
    email: 'hello@outofthebox.tours',
  },

  // Homepage
  introHeading: 'What is OutOfTheBox Tours',
  introText: [
    'We are not a travel agency. We are not a booking platform. We are a curated collective of independent local guides who believe that the best travel experiences are born from genuine human connection.',
    'Each guide in our collective has been carefully chosen not just for their knowledge, but for their passion, their stories, and their unique perspective on the places they call home.',
    'When you travel with us, you don\'t just see a destination—you experience it through the eyes of someone who truly belongs there.',
  ],

  tuscanyFocusHeading: 'Our Home: Tuscany',
  tuscanyFocusText: [
    'Tuscany is where our story begins. It\'s where our founder, a native Florentine, first discovered the magic of sharing local knowledge with curious travelers.',
    'From the cobblestone streets of Florence to the rolling hills of Chianti, from artisan workshops to family-owned vineyards, Tuscany remains the heart of our collective.',
  ],

  homeCTAHeading: 'Design your experience with us',
  homeCTAText: 'Every journey begins with a conversation. Tell us what moves you, and we\'ll connect you with the guide who can make it happen.',

  // Collective page
  collectiveIntro: [
    'We are a community of independent guides united by a shared philosophy: travel should be transformative, not transactional.',
  ],
  collectivePhilosophy: [
    'Travel has become too transactional. Tourists are herded through attractions, fed rehearsed scripts, and shuffled from one photo opportunity to the next. We believe there\'s a better way.',
    'At OutOfTheBox Tours, we\'ve built something different: a collective of independent guides who share a common vision. We\'re not a marketplace. We\'re not an algorithm. We\'re a carefully curated community of locals who have chosen to share their knowledge, their passion, and their home with travelers who seek something more.',
    'Every guide in our collective is here because they believe that the best travel experiences are born from genuine human connection—not from efficiency or scale.',
  ],
  collectiveValues: [
    { title: 'People Before Destinations', description: 'The guide you travel with matters more than the places you visit. We choose guides, not itineraries.' },
    { title: 'Depth Over Breadth', description: 'We\'d rather you truly understand one neighborhood than superficially cover ten attractions.' },
    { title: 'Local Knowledge', description: 'Our guides don\'t just know facts—they know stories, context, and the hidden layers that make a place alive.' },
    { title: 'Authentic Encounters', description: 'We create opportunities for real interactions with local people, craftspeople, and communities.' },
  ],
  collectiveSelection: [
    'Joining the collective isn\'t about submitting an application. It\'s about sharing a vision.',
    'Every guide in our collective has been personally invited because they demonstrate something rare: a genuine desire to share their home with travelers, not just to sell tours. They are storytellers, not script readers. They are neighbors, not salespeople.',
  ],
  founderNote: [
    'I grew up in Florence. I\'ve walked these streets my entire life. And for years, I watched as tourism transformed my city into something I barely recognized—a place of crowds, queues, and fleeting encounters.',
    'OutOfTheBox Tours was born from a simple frustration: I wanted to show travelers the Florence I knew—the hidden corners, the local craftspeople, the stories that never make it into guidebooks.',
    'Thank you for considering us. We hope to walk with you soon.',
  ],

  // Manifesto
  manifesto: [
    'We believe that travel should transform you.',
    'Not through the accumulation of passport stamps or the collection of selfies at famous landmarks—but through genuine encounters with people, places, and ideas that challenge your assumptions and expand your understanding of the world.',
    // Add more paragraphs as needed
  ],

  // Contact
  contactIntro: [
    'We\'re not a booking platform. There\'s no shopping cart, no instant checkout, no automated confirmation emails.',
    'Instead, we start with a conversation. Tell us what moves you—what you\'re curious about, what kind of traveler you are, what you hope to experience. We\'ll take it from there.',
  ],
  contactExpectations: 'We\'ll respond within 24-48 hours. Our team will review your message and either answer your questions directly or connect you with a guide who can help. No pressure, no sales pitch—just a genuine conversation about travel.',

  // SEO
  defaultDescription: 'A curated collective of local guides creating authentic, out-of-the-box travel experiences in Tuscany and beyond.',
};

// ============================================
// GUIDES - Edit this array to manage guides
// ============================================

export const guides: Guide[] = [
  // Example guide - replace with real data
  {
    id: 'guide-1',
    name: 'Marco Rossi',
    slug: 'marco-rossi',
    tagline: 'Florence through the eyes of a local artisan',
    shortBio: 'Born and raised in the Oltrarno, Marco combines his background in art history with deep connections to Florence\'s artisan community.',
    fullBio: [
      'I was born in a small apartment above my grandfather\'s leather workshop in the Oltrarno, the artisan quarter of Florence that tourists often overlook. While other kids played soccer, I spent my afternoons watching craftsmen transform raw materials into objects of beauty.',
      'After studying art history at the University of Florence, I worked for several years in museum education. But I always felt that the real Florence—the one I grew up in—was being lost to mass tourism.',
      'Now I dedicate myself to sharing the Florence I know: the hidden workshops, the family-run trattorias, the stories that never make it into guidebooks. My tours are conversations, not lectures. I want you to leave Florence feeling like you\'ve made a friend, not just seen a city.',
    ],
    guidingStyle: [
      'I don\'t do crowds. My tours are intimate—usually no more than four people—because real connection requires space for questions, detours, and unexpected discoveries.',
      'I believe the best moments happen when we slow down. We might spend an hour in a single workshop, watching an artisan work and hearing their story. Or we might stumble upon a neighborhood festival and join the celebration.',
    ],
    portrait: {
      src: '/images/guides/marco-rossi.jpg',
      alt: 'Marco Rossi in the Oltrarno district of Florence',
    },
    territories: ['florence', 'tuscany'],
    languages: [
      { language: 'it', proficiency: 'native' },
      { language: 'en', proficiency: 'fluent' },
      { language: 'fr', proficiency: 'conversational' },
    ],
    experiences: ['artisan-florence', 'oltrarno-walk'],
    testimonials: [
      {
        quote: 'Marco showed us a Florence we never knew existed. After two days with him, the city felt like home.',
        author: 'Sarah & Tom',
        location: 'New York, USA',
      },
      {
        quote: 'Not a tour—a friendship. Marco introduced us to his favorite craftspeople, and we\'re still in touch with some of them.',
        author: 'Kenji',
        location: 'Tokyo, Japan',
      },
    ],
    featured: true,
    order: 1,
  },
  // Add more guides here...
];

// ============================================
// HELPER FUNCTIONS
// ============================================

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

export function getFeaturedGuides(): Guide[] {
  return guides.filter((g) => g.featured).sort((a, b) => a.order - b.order);
}

export function getAllGuides(): Guide[] {
  return [...guides].sort((a, b) => a.order - b.order);
}

export function getGuidesByTerritory(territorySlug: string): Guide[] {
  return guides.filter((g) => g.territories.includes(territorySlug));
}

export function getAllTerritories(): string[] {
  const territories = new Set<string>();
  guides.forEach((g) => g.territories.forEach((t) => territories.add(t)));
  return Array.from(territories).sort();
}

export function getAllLanguages(): string[] {
  const languages = new Set<string>();
  guides.forEach((g) => g.languages.forEach((l) => languages.add(l.language)));
  return Array.from(languages).sort();
}

// Language display names
export const languageLabels: Record<string, string> = {
  en: 'English',
  it: 'Italian',
  fr: 'French',
  de: 'German',
  es: 'Spanish',
  pt: 'Portuguese',
  ja: 'Japanese',
  zh: 'Mandarin',
  ru: 'Russian',
  nl: 'Dutch',
};

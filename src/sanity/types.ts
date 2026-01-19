// TypeScript types for Sanity content (Experience and Destination only)
// Guide and SiteSettings are now static in /src/data/guides.ts

export interface SanityImage {
  asset: {
    _id: string;
    url: string;
    metadata?: {
      dimensions?: {
        width: number;
        height: number;
      };
      lqip?: string;
    };
  };
  alt: string;
  caption?: string;
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
  crop?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
}

export interface SEO {
  metaTitle?: string;
  metaDescription?: string;
  ogImageUrl?: string;
  noIndex?: boolean;
}

export interface PortableTextBlock {
  _type: string;
  _key: string;
  children?: Array<{
    _type: string;
    _key: string;
    text?: string;
    marks?: string[];
  }>;
  style?: string;
  markDefs?: Array<{
    _type: string;
    _key: string;
    href?: string;
    openInNewTab?: boolean;
  }>;
  listItem?: string;
  level?: number;
}

// Document Types

export interface Experience {
  _id: string;
  title: string;
  slug: string;
  theme: string;
  excerpt?: string;
  story?: PortableTextBlock[];
  context?: PortableTextBlock[];
  adaptabilityNote?: string;
  featuredImage?: SanityImage;
  gallery?: SanityImage[];
  guideSlugs?: string[];
  destination?: DestinationCard;
  relatedExperiences?: ExperienceCard[];
  featured?: boolean;
  seo?: SEO;
}

export interface ExperienceCard {
  _id: string;
  title: string;
  slug: string;
  theme: string;
  excerpt?: string;
  featuredImage?: SanityImage;
  destination?: {
    _id: string;
    name: string;
    slug: string;
  };
  guideSlugs?: string[];
  featured?: boolean;
}

export interface Destination {
  _id: string;
  name: string;
  slug: string;
  region?: string;
  shortDescription?: string;
  editorialDescription?: PortableTextBlock[];
  culturalNotes?: PortableTextBlock[];
  heroImage?: SanityImage;
  gallery?: SanityImage[];
  experiences?: ExperienceCard[];
  seo?: SEO;
}

export interface DestinationCard {
  _id: string;
  name: string;
  slug: string;
  region?: string;
  shortDescription?: string;
  heroImage?: SanityImage;
}

// Theme labels for experiences
export const themeLabels: Record<string, string> = {
  florence: 'Florence Outside the Box',
  'art-craft': 'Art & Craftsmanship',
  'food-wine': 'Food & Wine Culture',
  nature: 'Nature & Slow Travel',
  history: 'History & Heritage',
  'local-life': 'Local Life',
  'hidden-gems': 'Hidden Gems',
};

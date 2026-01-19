import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';

const projectId = import.meta.env.SANITY_PROJECT_ID || 'your-project-id';
const dataset = import.meta.env.SANITY_DATASET || 'production';
const isDev = projectId === 'your-project-id';

const realClient = createClient({
  projectId,
  dataset,
  apiVersion: '2025-01-19',
  useCdn: false,
});

// Wrapper client that returns empty data if credentials are not configured
export const client = {
  fetch: async <T = any>(query: string, params?: Record<string, any>): Promise<T> => {
    if (isDev) {
      console.warn('[Sanity] Using placeholder credentials. Configure SANITY_PROJECT_ID to fetch real data.');
      // Return appropriate empty data based on query structure
      const trimmed = query.trim();
      // Slug queries return arrays
      if (trimmed.includes('.slug.current')) {
        return [] as T;
      }
      // Grouped queries return objects with arrays
      if (trimmed.startsWith('{')) {
        return { themes: [], experiences: [], settings: {}, featuredGuides: [], featuredExperiences: [] } as T;
      }
      // Single document queries (with [0])
      if (trimmed.includes('[0]')) {
        return {} as T;
      }
      // Array queries
      return [] as T;
    }
    return realClient.fetch<T>(query, params);
  },
};

const builder = imageUrlBuilder(realClient);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

// Helper to get image URL with common transformations
export function getImageUrl(
  source: SanityImageSource,
  options: {
    width?: number;
    height?: number;
    quality?: number;
    format?: 'webp' | 'jpg' | 'png';
  } = {}
) {
  const { width, height, quality = 80, format = 'webp' } = options;

  let imageBuilder = builder.image(source);

  if (width) imageBuilder = imageBuilder.width(width);
  if (height) imageBuilder = imageBuilder.height(height);

  return imageBuilder.quality(quality).format(format).url();
}

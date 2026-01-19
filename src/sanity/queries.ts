// ============================================
// GROQ QUERY FRAGMENTS
// ============================================

const imageFragment = `
  asset->{
    _id,
    url,
    metadata {
      dimensions,
      lqip
    }
  },
  alt,
  caption,
  hotspot,
  crop
`;

const seoFragment = `
  metaTitle,
  metaDescription,
  "ogImageUrl": ogImage.asset->url,
  noIndex
`;

const experienceCardFragment = `
  _id,
  title,
  "slug": slug.current,
  excerpt,
  theme,
  featuredImage { ${imageFragment} },
  "destination": destination->{ _id, name, "slug": slug.current },
  guideSlugs,
  featured
`;

const destinationCardFragment = `
  _id,
  name,
  "slug": slug.current,
  region,
  shortDescription,
  heroImage { ${imageFragment} }
`;

// ============================================
// EXPERIENCES QUERIES
// ============================================

export const featuredExperiencesQuery = `
  *[_type == "experience" && featured == true] [0...3] {
    ${experienceCardFragment}
  }
`;

export const allExperiencesQuery = `
  *[_type == "experience"] | order(theme asc, title asc) {
    ${experienceCardFragment}
  }
`;

export const allExperiencesGroupedQuery = `{
  "themes": array::unique(*[_type == "experience"].theme),
  "experiences": *[_type == "experience"] | order(title asc) {
    ${experienceCardFragment}
  }
}`;

export const experienceBySlugQuery = `
  *[_type == "experience" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    theme,
    featuredImage { ${imageFragment} },
    excerpt,
    story,
    context,
    adaptabilityNote,
    gallery[] { ${imageFragment} },
    guideSlugs,
    "destination": destination-> {
      ${destinationCardFragment}
    },
    seo { ${seoFragment} },
    "relatedExperiences": *[_type == "experience" && theme == ^.theme && slug.current != $slug][0...3] {
      ${experienceCardFragment}
    }
  }
`;

export const experienceSlugsQuery = `
  *[_type == "experience" && defined(slug.current)].slug.current
`;

// ============================================
// DESTINATIONS QUERIES
// ============================================

export const allDestinationsQuery = `
  *[_type == "destination"] | order(name asc) {
    ${destinationCardFragment}
  }
`;

export const destinationBySlugQuery = `
  *[_type == "destination" && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    region,
    heroImage { ${imageFragment} },
    shortDescription,
    editorialDescription,
    culturalNotes,
    gallery[] { ${imageFragment} },
    seo { ${seoFragment} },
    "experiences": *[_type == "experience" && destination._ref == ^._id] {
      ${experienceCardFragment}
    }
  }
`;

export const destinationSlugsQuery = `
  *[_type == "destination" && defined(slug.current)].slug.current
`;

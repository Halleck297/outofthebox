import { defineType, defineField } from 'sanity';
import { EarthGlobeIcon } from '@sanity/icons';

export default defineType({
  name: 'destination',
  title: 'Destination',
  type: 'document',
  icon: EarthGlobeIcon,
  groups: [
    { name: 'main', title: 'Main Info', default: true },
    { name: 'content', title: 'Content' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'name',
      title: 'Destination Name',
      type: 'string',
      group: 'main',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'main',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'region',
      title: 'Region/Country',
      type: 'string',
      group: 'main',
      description: 'e.g., "Tuscany, Italy" or "Italy"',
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'imageWithAlt',
      group: 'main',
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short Description',
      type: 'text',
      rows: 3,
      description: 'Brief intro for cards (max 200 characters)',
      group: 'main',
      validation: (rule) => rule.max(200),
    }),
    defineField({
      name: 'editorialDescription',
      title: 'Editorial Description',
      type: 'portableText',
      description: 'Full cultural context and sense of place',
      group: 'content',
    }),
    defineField({
      name: 'culturalNotes',
      title: 'Cultural Notes',
      type: 'portableText',
      description: 'Important cultural context for travelers',
      group: 'content',
    }),
    defineField({
      name: 'gallery',
      title: 'Image Gallery',
      type: 'array',
      of: [{ type: 'imageWithAlt' }],
      group: 'content',
    }),
    defineField({
      name: 'seo',
      title: 'SEO Settings',
      type: 'seo',
      group: 'seo',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'region',
      media: 'heroImage',
    },
  },
  orderings: [
    {
      title: 'Name A-Z',
      name: 'nameAsc',
      by: [{ field: 'name', direction: 'asc' }],
    },
  ],
});

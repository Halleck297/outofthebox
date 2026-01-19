import { defineType, defineField, defineArrayMember } from 'sanity';
import { StarIcon } from '@sanity/icons';

const themeOptions = [
  { title: 'Florence Outside the Box', value: 'florence' },
  { title: 'Art & Craftsmanship', value: 'art-craft' },
  { title: 'Food & Wine Culture', value: 'food-wine' },
  { title: 'Nature & Slow Travel', value: 'nature' },
  { title: 'History & Heritage', value: 'history' },
  { title: 'Local Life', value: 'local-life' },
  { title: 'Hidden Gems', value: 'hidden-gems' },
];

export default defineType({
  name: 'experience',
  title: 'Experience',
  type: 'document',
  icon: StarIcon,
  groups: [
    { name: 'main', title: 'Main Info', default: true },
    { name: 'story', title: 'Story' },
    { name: 'connections', title: 'Connections' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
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
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'featuredImage',
      title: 'Featured Image',
      type: 'imageWithAlt',
      group: 'main',
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 3,
      description: 'Brief teaser for listings (max 250 characters)',
      group: 'main',
      validation: (rule) => rule.max(250),
    }),
    defineField({
      name: 'theme',
      title: 'Theme',
      type: 'string',
      group: 'main',
      options: {
        list: themeOptions,
        layout: 'dropdown',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'story',
      title: 'The Story',
      type: 'portableText',
      description: 'Editorial narrative about this experience',
      group: 'story',
    }),
    defineField({
      name: 'context',
      title: 'Cultural Context',
      type: 'portableText',
      description: 'Historical and cultural background',
      group: 'story',
    }),
    defineField({
      name: 'adaptabilityNote',
      title: 'Adaptability Note',
      type: 'text',
      rows: 2,
      description: 'How this experience can be customized',
      group: 'story',
    }),
    defineField({
      name: 'guideSlugs',
      title: 'Guide Slugs',
      description: 'Enter the slugs of guides who offer this experience (e.g., "marco-rossi", "sofia-bianchi")',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'connections',
    }),
    defineField({
      name: 'destination',
      title: 'Destination',
      type: 'reference',
      to: [{ type: 'destination' }],
      group: 'connections',
    }),
    defineField({
      name: 'gallery',
      title: 'Image Gallery',
      type: 'array',
      of: [{ type: 'imageWithAlt' }],
      group: 'main',
    }),
    defineField({
      name: 'featured',
      title: 'Featured on Homepage',
      type: 'boolean',
      initialValue: false,
      group: 'main',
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
      title: 'title',
      theme: 'theme',
      media: 'featuredImage',
    },
    prepare({ title, theme, media }) {
      const themeLabel = themeOptions.find((t) => t.value === theme)?.title || theme;
      return {
        title,
        subtitle: themeLabel,
        media,
      };
    },
  },
});

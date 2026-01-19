import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './sanity/schemas';

export default defineConfig({
  name: 'outofthebox',
  title: 'OutOfTheBox Tours',

  projectId: '56r3pmc2',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Experiences')
              .icon(() => '✨')
              .child(S.documentTypeList('experience').title('Experiences')),
            S.listItem()
              .title('Destinations')
              .icon(() => '🌍')
              .child(S.documentTypeList('destination').title('Destinations')),
          ]),
    }),
    visionTool({
      defaultApiVersion: '2025-01-19',
    }),
  ],

  schema: {
    types: schemaTypes,
  },
});

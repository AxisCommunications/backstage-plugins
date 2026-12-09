import { InMemoryCatalogClient } from '@backstage/catalog-client/testUtils';
import {
  ApiBlueprint,
  createFrontendModule,
} from '@backstage/frontend-plugin-api';
import catalogPlugin from '@backstage/plugin-catalog/alpha';
import { catalogApiRef } from '@backstage/plugin-catalog-react';
import readmePlugin from '../src/alpha';
import { readmeApiRef } from '../src/api/ReadmeApi';
import mockEntity from './__fixtures__/entity.json';
import mockedReadmeContent from './__fixtures__/mockedReadmeContent.json';

const [content, contentType] = mockedReadmeContent;

const devCatalogModule = createFrontendModule({
  pluginId: 'catalog',
  extensions: [
    ApiBlueprint.make({
      params: defineParams =>
        defineParams({
          api: catalogApiRef,
          deps: {},
          factory: () => new InMemoryCatalogClient({ entities: [mockEntity] }),
        }),
    }),
  ],
});

const devReadmeModule = createFrontendModule({
  pluginId: 'readme',
  extensions: [
    ApiBlueprint.make({
      params: defineParams =>
        defineParams({
          api: readmeApiRef,
          deps: {},
          factory: () => ({
            async getReadmeContent(): Promise<[string, string]> {
              return [content, contentType];
            },
          }),
        }),
    }),
  ],
});

export const devFeatures = [
  catalogPlugin,
  devCatalogModule,
  readmePlugin,
  devReadmeModule,
];

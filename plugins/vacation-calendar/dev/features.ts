import { InMemoryCatalogClient } from '@backstage/catalog-client/testUtils';
import {
  ApiBlueprint,
  createFrontendModule,
  microsoftAuthApiRef,
} from '@backstage/frontend-plugin-api';
import catalogPlugin from '@backstage/plugin-catalog/alpha';
import { catalogApiRef } from '@backstage/plugin-catalog-react';
import vacationCalendarPlugin from '../src/alpha';
import { vacationCalendarApiRef } from '../src/api';
import mockEntities from './__fixtures__/mockEntities.json';
import { mockVacationCalendarApi } from './__fixtures__/mockVacationCalendarApi';

const unsupportedAuthMethod = () => {
  throw new Error('Only calendar access tokens are available in the dev app');
};

const devAppModule = createFrontendModule({
  pluginId: 'app',
  extensions: [
    ApiBlueprint.make({
      name: 'auth-microsoft',
      params: defineParams =>
        defineParams({
          api: microsoftAuthApiRef,
          deps: {},
          factory: () => ({
            getAccessToken: async () => 'token',
            getIdToken: unsupportedAuthMethod,
            getProfile: unsupportedAuthMethod,
            getBackstageIdentity: unsupportedAuthMethod,
            signIn: unsupportedAuthMethod,
            signOut: unsupportedAuthMethod,
            sessionState$: unsupportedAuthMethod,
          }),
        }),
    }),
  ],
});

const devCatalogModule = createFrontendModule({
  pluginId: 'catalog',
  extensions: [
    ApiBlueprint.make({
      params: defineParams =>
        defineParams({
          api: catalogApiRef,
          deps: {},
          factory: () => new InMemoryCatalogClient({ entities: mockEntities }),
        }),
    }),
  ],
});

const devVacationCalendarModule = createFrontendModule({
  pluginId: 'vacation-calendar',
  extensions: [
    ApiBlueprint.make({
      params: defineParams =>
        defineParams({
          api: vacationCalendarApiRef,
          deps: {},
          factory: () => mockVacationCalendarApi,
        }),
    }),
  ],
});

export const devFeatures = [
  devAppModule,
  catalogPlugin,
  devCatalogModule,
  vacationCalendarPlugin,
  devVacationCalendarModule,
];

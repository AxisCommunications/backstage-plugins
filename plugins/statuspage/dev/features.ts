import { STATUSPAGE_ANNOTATION } from '@axis-backstage/plugin-statuspage-common';
import { InMemoryCatalogClient } from '@backstage/catalog-client/testUtils';
import {
  ApiBlueprint,
  createFrontendModule,
} from '@backstage/frontend-plugin-api';
import catalogPlugin from '@backstage/plugin-catalog/alpha';
import { catalogApiRef } from '@backstage/plugin-catalog-react';
import MonitorHeartOutlinedIcon from '@mui/icons-material/MonitorHeartOutlined';
import { createElement } from 'react';
import { z } from 'zod';
import statuspagePlugin from '../src/alpha';
import { statuspageApiRef } from '../src/api/StatuspageApi';
import mockGetComponents from './__fixtures__/mockGetComponents.json';
import mockGetComponentGroups from './__fixtures__/mockGetComponentGroups.json';

const componentStatus = z.enum([
  'under_maintenance',
  'operational',
  'degraded_performance',
  'partial_outage',
  'major_outage',
]);

const devCatalogModule = createFrontendModule({
  pluginId: 'catalog',
  extensions: [
    ApiBlueprint.make({
      params: defineParams =>
        defineParams({
          api: catalogApiRef,
          deps: {},
          factory: () =>
            new InMemoryCatalogClient({
              entities: [
                {
                  apiVersion: 'backstage.io/v1alpha1',
                  kind: 'Component',
                  metadata: {
                    name: 'example-service',
                    title: 'Example Service',
                    annotations: {
                      [STATUSPAGE_ANNOTATION]: 'your-instance-name:c1,g2',
                    },
                  },
                  spec: {
                    type: 'service',
                    lifecycle: 'experimental',
                    owner: 'team-example',
                  },
                },
              ],
            }),
        }),
    }),
  ],
});

const devStatuspageModule = createFrontendModule({
  pluginId: 'statuspage',
  extensions: [
    ApiBlueprint.make({
      params: defineParams =>
        defineParams({
          api: statuspageApiRef,
          deps: {},
          factory: () => ({
            getComponents: async () =>
              mockGetComponents.map(component => ({
                ...component,
                status: componentStatus.parse(component.status),
                created_at: new Date(component.created_at),
                updated_at: new Date(component.updated_at),
                start_date: component.start_date
                  ? new Date(component.start_date)
                  : null,
              })),
            getComponentGroups: async () =>
              mockGetComponentGroups.map(group => ({
                ...group,
                created_at: new Date(group.created_at),
                updated_at: new Date(group.updated_at),
              })),
            getLink: async () => ({ url: 'https://example.statuspage.io' }),
          }),
        }),
    }),
  ],
});

export const devFeatures = [
  catalogPlugin,
  devCatalogModule,
  statuspagePlugin.withOverrides({
    title: 'Statuspage',
    icon: createElement(MonitorHeartOutlinedIcon, { fontSize: 'inherit' }),
  }),
  devStatuspageModule,
];

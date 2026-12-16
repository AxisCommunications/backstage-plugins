import { ReactNode } from 'react';
import { createRouteRef, PageBlueprint } from '@backstage/frontend-plugin-api';
import { InMemoryCatalogClient } from '@backstage/catalog-client/testUtils';
import catalogPlugin from '@backstage/plugin-catalog/alpha';
import { catalogApiRef } from '@backstage/plugin-catalog-react';
import { EntityContentBlueprint } from '@backstage/plugin-catalog-react/alpha';
import { RiDashboardLine } from '@remixicon/react';
import jiraDashboardPlugin from '../src/alpha';
import { jiraApi } from '../src/alpha/apis';
import { JiraDashboardApi, jiraDashboardApiRef } from '../src/api';
import { JiraProjectCard } from '../src/components/JiraProjectCard';
import { JiraTable } from '../src/components/JiraTable';
import { JiraUserIssuesCard } from '../src/components/JiraUserIssuesCard';
import { JiraUserIssuesTable } from '../src/components/JiraUserIssuesTable';
import { Content, Page } from '@backstage/core-components';
import {
  Entity,
  stringifyEntityRef,
  UserEntity,
} from '@backstage/catalog-model';
import { Flex, Link, Text } from '@backstage/ui';
import {
  Issue,
  JiraDataResponse,
  JiraResponse,
  Project,
} from '@axis-backstage/plugin-jira-dashboard-common';
import multiProjectResponse from './__fixtures__/jiraResponse.json';
import singleProjectResponse from './__fixtures__/singleProjectResponse.json';
import cloudResponse from './__fixtures__/jiraCloudResponse.json';
import multiProjectEntity from './__fixtures__/entity.json';

// One entity per dashboard variant. The mock API returns a different fixture
// per entity ref, so all three dashboards can coexist in the same dev app.
const singleProjectEntity: Entity = {
  apiVersion: 'backstage.io/v1alpha1',
  kind: 'Component',
  metadata: {
    name: 'single-project-service',
    description: 'Entity backed by a single Jira Server project',
    annotations: { 'jira.com/project-key': 'BS' },
  },
  spec: { lifecycle: 'production', type: 'service', owner: 'user:guest' },
};

const cloudProjectEntity: Entity = {
  apiVersion: 'backstage.io/v1alpha1',
  kind: 'Component',
  metadata: {
    name: 'jenkins-meeting-actions',
    description: 'Entity backed by a Jira Cloud project',
    annotations: { 'jira.com/project-key': 'MEETING' },
  },
  spec: { lifecycle: 'production', type: 'service', owner: 'user:guest' },
};

const guestEntity: UserEntity = {
  apiVersion: 'backstage.io/v1alpha1',
  kind: 'User',
  metadata: { name: 'guest' },
  spec: { profile: { displayName: 'Demo Jira User' }, memberOf: [] },
};

// Fixtures are intentionally partial vs the full Jira schema, hence the casts.
const responsesByEntityRef: Record<string, JiraResponse> = {
  [stringifyEntityRef(multiProjectEntity)]:
    multiProjectResponse as unknown as JiraResponse,
  [stringifyEntityRef(singleProjectEntity)]:
    singleProjectResponse as unknown as JiraResponse,
  [stringifyEntityRef(cloudProjectEntity)]:
    cloudResponse as unknown as JiraResponse,
};

const userIssues = (singleProjectResponse.data[0].issues ??
  []) as unknown as Issue[];

const mockJiraDashboardApi: JiraDashboardApi = {
  getJiraResponseByEntity: async entityRef => {
    const response = responsesByEntityRef[entityRef];
    if (!response) {
      throw new Error(`No Jira dashboard fixture for ${entityRef}`);
    }
    return response;
  },
  getLoggedInUserIssues: async () => userIssues,
  getProjectAvatar: async () => undefined,
};

// Standalone fixtures for the component-in-isolation pages.
const sampleProject = singleProjectResponse.project as Project;
const sampleDataGroup = singleProjectResponse
  .data[0] as unknown as JiraDataResponse;
const emptyDataGroup: JiraDataResponse = {
  name: 'No open issues',
  type: 'filter',
  query: 'resolution = Unresolved ORDER BY updated DESC',
  issues: [],
};
const minimalProject: Project = {
  name: 'Minimal Project',
  key: 'MIN',
  description: '',
  avatarUrls: {
    '48x48': 'https://api.dicebear.com/6.x/open-peeps/svg?seed=Min',
  },
  projectTypeKey: '',
  lead: { key: '', displayName: '' },
  self: 'https://jira.com/project/999',
};

function DevPage(props: { children: ReactNode }) {
  return (
    <Page themeId="home">
      <Content>{props.children}</Content>
    </Page>
  );
}

function Section(props: { title: string; children: ReactNode }) {
  return (
    <Flex direction="column" gap="4" mb="6">
      <Text variant="title-small">{props.title}</Text>
      {props.children}
    </Flex>
  );
}

const devPages = [
  {
    title: 'JiraTable states',
    path: '/jira-table',
    element: (
      <DevPage>
        <Section title="With filters (showFilters)">
          <JiraTable
            tableContent={sampleDataGroup}
            project={sampleProject}
            showFilters
          />
        </Section>
        <Section title="Without filters">
          <JiraTable tableContent={sampleDataGroup} project={sampleProject} />
        </Section>
        <Section title="Empty (no issues)">
          <JiraTable
            tableContent={emptyDataGroup}
            project={sampleProject}
            showFilters
          />
        </Section>
      </DevPage>
    ),
  },
  {
    title: 'JiraProjectCard',
    path: '/jira-project-card',
    element: (
      <DevPage>
        <Section title="Full project (category, description, lead)">
          <JiraProjectCard project={sampleProject} />
        </Section>
        <Section title="Minimal project (no category/description/lead)">
          <JiraProjectCard project={minimalProject} />
        </Section>
      </DevPage>
    ),
  },
].map(({ title, path, element }) =>
  PageBlueprint.make({
    name: path.slice(1),
    params: {
      title,
      path,
      icon: <RiDashboardLine />,
      routeRef: createRouteRef(),
      noHeader: true,
      loader: async () => element,
    },
  }),
);

const devUserIssuesContent = EntityContentBlueprint.make({
  name: 'user-issues',
  params: {
    title: 'Jira User Issues',
    path: '/jira-user-issues',
    filter: entity => entity.kind.toLowerCase() === 'user',
    loader: async () => (
      <>
        <Section title="Card with footer action (footerActions)">
          <JiraUserIssuesCard
            title="My open issues"
            footerActions={
              <Link
                href="https://jira.com/issues/?jql=assignee=currentUser()"
                target="_blank"
                rel="noopener noreferrer"
              >
                View all my issues in Jira
              </Link>
            }
          />
        </Section>
        <Section title="Card without footer">
          <JiraUserIssuesCard title="My open issues" />
        </Section>
        <Section title="Table only (JiraUserIssuesTable)">
          <JiraUserIssuesTable />
        </Section>
      </>
    ),
  },
});

const devJiraDashboardPlugin = jiraDashboardPlugin.withOverrides({
  extensions: [
    jiraApi.override({
      factory: originalFactory =>
        originalFactory({
          params: defineParams =>
            defineParams({
              api: jiraDashboardApiRef,
              deps: {},
              factory: () => mockJiraDashboardApi,
            }),
        }),
    }),
    devUserIssuesContent,
    ...devPages,
  ],
});

const devCatalogPlugin = catalogPlugin.withOverrides({
  extensions: [
    catalogPlugin.getExtension('api:catalog').override({
      factory: originalFactory =>
        originalFactory({
          params: defineParams =>
            defineParams({
              api: catalogApiRef,
              deps: {},
              factory: () =>
                new InMemoryCatalogClient({
                  entities: [
                    multiProjectEntity,
                    singleProjectEntity,
                    cloudProjectEntity,
                    guestEntity,
                  ],
                }),
            }),
        }),
    }),
  ],
});

export const devFeatures = [devCatalogPlugin, devJiraDashboardPlugin];

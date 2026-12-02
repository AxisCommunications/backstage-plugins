import { ReadmeCard } from './ReadmeCard';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import { screen } from '@testing-library/react';
import {
  registerMswTestHooks,
  renderInTestApp,
  TestApiRegistry,
  MockFetchApi,
} from '@backstage/test-utils';
import { EntityProvider } from '@backstage/plugin-catalog-react';
import mockedEntity from '../../../dev/__fixtures__/entity.json';
import { ApiProvider, UrlPatternDiscovery } from '@backstage/core-app-api';
import mockedReadmeContent from '../../../dev/__fixtures__/mockedReadmeContent.json';
import { readmeApiRef } from '../../api/ReadmeApi';
import { ReadmeClient } from '../../api/ReadmeClient';
import { IdentityApi, ProfileInfo } from '@backstage/core-plugin-api';
import userEvent from '@testing-library/user-event';

describe('ReadmeCard', () => {
  const server = setupServer();
  registerMswTestHooks(server);

  const mockBaseUrl = 'http://localhost:7007/api/readme';
  let readmeClient: ReadmeClient;
  let apis: TestApiRegistry;

  const testProfile: Partial<ProfileInfo> = {
    displayName: 'Display Name',
  };

  const discoveryApi = UrlPatternDiscovery.compile(mockBaseUrl);
  const fetchApi = new MockFetchApi();
  const identityApi: IdentityApi = {
    getBackstageIdentity: async () => ({
      type: 'user',
      userEntityRef: 'user:default/guest',
      ownershipEntityRefs: ['user:default/guest', 'group:default/tools'],
    }),
    getCredentials: async () => ({ token: undefined }),
    getProfileInfo: async () => testProfile,
    signOut: jest.fn(),
  };

  // setup mock response
  beforeEach(() => {
    readmeClient = new ReadmeClient({ discoveryApi, fetchApi, identityApi });
    apis = TestApiRegistry.from([readmeApiRef, readmeClient]);
    server.use(
      http.get(`${mockBaseUrl}/:kind/:namespace/:name`, () =>
        HttpResponse.json(mockedReadmeContent, { status: 200 }),
      ),
    );
  });

  afterEach(() => server.resetHandlers());

  afterAll(() => server.close());

  it('should render card title', async () => {
    await renderInTestApp(
      <EntityProvider entity={mockedEntity}>
        <ApiProvider apis={apis}>
          <ReadmeCard />,
        </ApiProvider>
      </EntityProvider>,
    );
    expect(screen.getByText('README')).toBeInTheDocument();
  });

  it('should open dialog on click', async () => {
    await renderInTestApp(
      <EntityProvider entity={mockedEntity}>
        <ApiProvider apis={apis}>
          <ReadmeCard />,
        </ApiProvider>
      </EntityProvider>,
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Open full view' }),
    );
    expect(screen.getByRole('dialog', { name: 'README' })).toBeInTheDocument();
  });
});

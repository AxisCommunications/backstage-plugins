import { renderInTestApp } from '@backstage/test-utils';
import { JiraProjectCard } from './JiraProjectCard';
import mockedProject from '../__fixtures__/mockedProject.json';
import mockedJiraCloudProject from './__fixtures__/mockedJiraCloudProject.json';

describe('JiraDashboardContent', () => {
  it('renders component without error', async () => {
    const rendered = await renderInTestApp(
      <JiraProjectCard project={mockedProject} />,
    );
    expect(rendered.getByText('Backstage | Software')).toBeInTheDocument();
  });

  it('renders component retrieving Jira Cloud data', async () => {
    const rendered = await renderInTestApp(
      <JiraProjectCard project={mockedJiraCloudProject} />,
    );
    expect(rendered.getByText('Jenkins | software')).toBeInTheDocument();
  });
});

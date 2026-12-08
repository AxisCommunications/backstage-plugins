import { STATUSPAGE_ANNOTATION } from '@axis-backstage/plugin-statuspage-common';
import { EntityProvider } from '@backstage/plugin-catalog-react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import mockGetComponents from '../../dev/__fixtures__/mockGetComponents.json';
import mockGetComponentGroups from '../../dev/__fixtures__/mockGetComponentGroups.json';
import { useComponents } from '../hooks/useComponents';
import { StatuspageComponent } from './StatuspageComponent';
import { StatuspageEntityCard } from './StatuspageEntityCard';

jest.mock('../hooks/useComponents');

const url = 'https://example.statuspage.io';

function renderEntityCard(selection: string) {
  return render(
    <EntityProvider
      entity={{
        apiVersion: 'backstage.io/v1alpha1',
        kind: 'Component',
        metadata: {
          name: 'example',
          annotations: { [STATUSPAGE_ANNOTATION]: `example:${selection}` },
        },
      }}
    >
      <StatuspageEntityCard />
    </EntityProvider>,
  );
}

describe('Statuspage', () => {
  beforeEach(() => {
    jest.mocked(useComponents).mockReturnValue({
      loading: false,
      value: {
        url,
        components: mockGetComponents.map(component => ({
          ...component,
          status: component.id === 'c1' ? 'major_outage' : 'operational',
          created_at: new Date(component.created_at),
          updated_at: new Date(component.updated_at),
          start_date: component.start_date
            ? new Date(component.start_date)
            : null,
        })),
        componentGroups: mockGetComponentGroups.map(group => ({
          ...group,
          created_at: new Date(group.created_at),
          updated_at: new Date(group.updated_at),
        })),
      },
    });
  });

  it('links to the external status page and opens initially collapsed groups', () => {
    render(<StatuspageComponent name="example" />);

    expect(
      screen.getByRole('heading', { name: 'Status of our services' }),
    ).toBeVisible();
    const link = screen.getByRole('link', {
      name: 'Go to our statuspage',
    });
    expect(link).toHaveAttribute('href', url);
    expect(link).toHaveAttribute('target', '_blank');

    const group = screen.getByRole('button', {
      name: /Backend infrastructure Major Outage/,
    });
    expect(group).toHaveAttribute('aria-expanded', 'false');
    expect(
      screen.queryByRole('cell', { name: 'RabbitMQ' }),
    ).not.toBeInTheDocument();

    fireEvent.click(group);

    expect(group).toHaveAttribute('aria-expanded', 'true');
    const row = screen.getByRole('row', { name: 'RabbitMQ Major Outage' });
    expect(
      within(row).getByRole('cell', { name: 'Major Outage' }),
    ).toBeVisible();
  });

  it('initially expands only the groups selected by the entity annotation', () => {
    renderEntityCard('g1');

    expect(
      screen.getByRole('heading', { name: 'Service Status', level: 3 }),
    ).toBeVisible();
    expect(
      screen.getByRole('link', { name: 'Go to our statuspage' }),
    ).toHaveAttribute('href', url);
    expect(
      screen.getByRole('button', { name: /Backend infrastructure/ }),
    ).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('cell', { name: 'RabbitMQ' })).toBeVisible();
    expect(
      screen.queryByRole('button', { name: /Backstage/ }),
    ).not.toBeInTheDocument();
  });

  it('shows an error when the entity annotation matches no components', () => {
    renderEntityCard('unknown');

    expect(screen.getByText(/components could not be found/)).toBeVisible();
  });
});

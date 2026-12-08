import { ResponseErrorPanel } from '@backstage/core-components';
import { Alert, Flex, Skeleton } from '@backstage/ui';
import { EntityInfoCard, useEntity } from '@backstage/plugin-catalog-react';
import { ComponentsTable } from './ComponentsTable';
import { ComponentGroupsList } from './ComponentGroupsList';
import { StatuspageLink } from './StatuspageLink';
import { STATUSPAGE_ANNOTATION } from '@axis-backstage/plugin-statuspage-common';
import { useComponents } from '../hooks/useComponents';

/**
 * Statuspage card intended for the EntityPage. Allows embedding of specific
 * statuspage components and component groups.
 *
 * @public
 */
export const StatuspageEntityCard = () => {
  const { entity } = useEntity();
  const [name, wantedComponentsStr] =
    entity.metadata.annotations?.[STATUSPAGE_ANNOTATION]?.split(':')!;
  const wantedComponents = wantedComponentsStr?.split(',').map(it => it.trim());

  const { loading, error, value } = useComponents(name);

  if (loading) {
    return (
      <Skeleton
        role="status"
        aria-label="Loading service status"
        width="100%"
        height={4}
      />
    );
  }
  if (error) {
    return <ResponseErrorPanel error={error} />;
  }

  const fullStatuspage = !wantedComponents;
  const filteredComponents =
    value?.components.filter(
      c => !fullStatuspage && !c.group && wantedComponents.includes(c.id),
    ) || [];
  const filteredComponentGroups =
    value?.componentGroups.filter(
      c => fullStatuspage || wantedComponents.includes(c.id),
    ) || [];
  return (
    <EntityInfoCard
      title="Service Status"
      headerActions={value?.url ? <StatuspageLink url={value.url} /> : null}
    >
      {!filteredComponents.length && !filteredComponentGroups.length ? (
        <Alert
          status="danger"
          description="The specified statuspage.io components could not be found. Check your annotation."
        />
      ) : (
        <Flex direction="column" gap="2">
          {filteredComponents.length > 0 ? (
            <ComponentsTable components={filteredComponents} />
          ) : null}
          {filteredComponentGroups.length > 0 ? (
            <ComponentGroupsList
              components={value?.components || []}
              componentGroups={filteredComponentGroups}
              expanded={!fullStatuspage}
            />
          ) : null}
        </Flex>
      )}
    </EntityInfoCard>
  );
};

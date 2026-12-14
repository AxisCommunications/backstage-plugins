import { ResponseErrorPanel } from '@backstage/core-components';
import { Container, Header, Skeleton } from '@backstage/ui';
import type { JSX } from 'react';
import { useComponents } from '../hooks/useComponents';
import { ComponentGroupsList } from './ComponentGroupsList';
import { StatuspageLink } from './StatuspageLink';

/**
 * StatuspageComponent props.
 *
 * @public
 */
export type StatuspageProps = {
  name: string;
};

function renderStatuspageContent({
  loading,
  error,
  value,
}: ReturnType<typeof useComponents>): JSX.Element {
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
  return (
    <ComponentGroupsList
      components={value?.components ?? []}
      componentGroups={value?.componentGroups ?? []}
    />
  );
}

/**
 * Visualizes a full statuspage.
 *
 * @param name - instance name from app config.
 * @public
 */
export const StatuspageComponent = ({ name }: StatuspageProps) => {
  const statuspage = useComponents(name);
  const url = statuspage.value?.url;

  return (
    <>
      <Header
        title="Status of our services"
        customActions={url ? <StatuspageLink url={url} /> : null}
      />
      <Container>{renderStatuspageContent(statuspage)}</Container>
    </>
  );
};

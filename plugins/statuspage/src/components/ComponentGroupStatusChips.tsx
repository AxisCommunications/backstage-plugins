import { Fragment } from 'react';
import type { ComponentsTableProps } from './ComponentsTable';
import { StatusChip } from './StatusChip';

export const ComponentGroupStatusChips = ({
  components,
}: ComponentsTableProps) => {
  const affected = components.filter(
    component => component.status !== 'operational',
  );
  return affected.length ? (
    <>
      {affected.map(({ id, status }) => (
        <Fragment key={id}>
          {' '}
          <StatusChip status={status} />
        </Fragment>
      ))}
    </>
  ) : (
    <>
      {' '}
      <StatusChip status="operational" />
    </>
  );
};

import { Text, VisuallyHidden } from '@backstage/ui';
import type { Component } from '@axis-backstage/plugin-statuspage-common';
import { StatusChip } from './StatusChip';
import styles from './Statuspage.module.css';

export type ComponentsTableProps = {
  components: Component[];
};

export const ComponentsTable = ({ components }: ComponentsTableProps) => {
  if (!components.length) {
    return <Text color="secondary">No records to display</Text>;
  }

  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th scope="col">
            <VisuallyHidden>System</VisuallyHidden>
          </th>
          <th scope="col">
            <VisuallyHidden>Status</VisuallyHidden>
          </th>
        </tr>
      </thead>
      <tbody>
        {components.map(({ id, name, status }) => (
          <tr key={id}>
            <td>
              <Text>{name}</Text>
            </td>
            <td>
              <StatusChip status={status} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

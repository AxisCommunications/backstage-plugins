import { Text } from '@backstage/ui';
import type { ComponentStatus } from '@axis-backstage/plugin-statuspage-common';
import styles from './Statuspage.module.css';

const statusColorMap: Record<ComponentStatus, string> = {
  under_maintenance: 'info',
  operational: 'success',
  degraded_performance: 'warning',
  partial_outage: 'warning',
  major_outage: 'danger',
};

type StatusChipProps = {
  status: ComponentStatus;
};

const formatStatusString = (status: string): string =>
  status
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');

export const StatusChip = ({ status }: StatusChipProps) => (
  <Text
    className={styles.status}
    data-status={statusColorMap[status]}
    variant="body-medium"
  >
    {formatStatusString(status)}
  </Text>
);

import { TableOptions } from '@backstage/core-components';
import { EntityInfoCard } from '@backstage/plugin-catalog-react';
import type { ReactNode } from 'react';

import {
  JiraUserIssuesTable,
  TableComponentProps,
} from '../JiraUserIssuesTable';

import { Issue } from '@axis-backstage/plugin-jira-dashboard-common';

/**
 * Jira user issues list card properties
 * @public */
export type JiraUserIssuesCardProps = {
  title?: string;
  maxResults?: number;
  footerActions?: ReactNode;
  tableOptions?: TableOptions<Issue>;
  tableStyle?: TableComponentProps['style'];
  filterName?: string;
};

/**
 * Jira user issues list card.
 * @public */
export const JiraUserIssuesCard = ({
  title,
  maxResults,
  footerActions,
  tableOptions = {
    toolbar: false,
    search: false,
    paging: true,
    pageSize: 10,
  },
  tableStyle = {
    padding: '0px',
    overflowY: 'auto',
    width: '100%',
  },
  filterName,
}: JiraUserIssuesCardProps) => {
  return (
    <EntityInfoCard title={title} footerActions={footerActions}>
      <JiraUserIssuesTable
        maxResults={maxResults}
        tableOptions={tableOptions}
        tableStyle={tableStyle}
        filterName={filterName}
      />
    </EntityInfoCard>
  );
};

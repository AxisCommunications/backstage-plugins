import {
  Accordion,
  AccordionPanel,
  AccordionTrigger,
  Text,
} from '@backstage/ui';
import { ComponentsTable } from './ComponentsTable';
import { ComponentGroupStatusChips } from './ComponentGroupStatusChips';
import type {
  Component,
  ComponentGroup,
} from '@axis-backstage/plugin-statuspage-common';
import styles from './Statuspage.module.css';

export type ComponentGroupProps = {
  components: Component[];
  componentGroup: ComponentGroup;
  expanded?: boolean;
};

export const ComponentGroupCard = ({
  components,
  componentGroup,
  expanded = false,
}: ComponentGroupProps) => {
  return (
    <Accordion defaultExpanded={expanded}>
      <AccordionTrigger level={3}>
        <span className={styles.groupSummary}>
          <Text weight="bold">{componentGroup.name}</Text>
          <ComponentGroupStatusChips components={components} />
        </span>
      </AccordionTrigger>
      <AccordionPanel>
        <ComponentsTable components={components} />
      </AccordionPanel>
    </Accordion>
  );
};

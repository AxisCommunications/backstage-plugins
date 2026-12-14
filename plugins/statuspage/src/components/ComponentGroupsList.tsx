import { Flex } from '@backstage/ui';
import { ComponentGroupCard } from './ComponentGroupCard';
import type {
  Component,
  ComponentGroup,
} from '@axis-backstage/plugin-statuspage-common';

export type ComponentGroupListProps = {
  components: Component[];
  componentGroups: ComponentGroup[];
  expanded?: boolean;
};

export const ComponentGroupsList = ({
  components,
  componentGroups,
  expanded,
}: ComponentGroupListProps) => {
  return (
    <Flex direction="column" gap="2">
      {componentGroups.map(componentGroup => (
        <ComponentGroupCard
          key={componentGroup.id}
          componentGroup={componentGroup}
          components={components.filter(c => c.group_id === componentGroup.id)}
          expanded={expanded}
        />
      ))}
    </Flex>
  );
};

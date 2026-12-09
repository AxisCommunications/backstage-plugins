import { InfoCard } from '@backstage/core-components';
import type { InfoCardVariants } from '@backstage/core-components';
import { ResponseError } from '@backstage/errors';
import { EntityInfoCard } from '@backstage/plugin-catalog-react';
import { Box, ButtonIcon, Tooltip, TooltipTrigger } from '@backstage/ui';
import { RiFullscreenLine } from '@remixicon/react';
import type { ReactElement } from 'react';
import { useFullViewParam } from '../../hooks/useFullViewParam';
import { useReadmeContent } from '../../hooks/useReadmeContent';
import { ReadmeContent } from '../ReadmeContent';
import { ReadmeDialog } from '../ReadmeDialog/ReadmeDialog';

/**
 * Props for the ReadmeCard component.
 * @public
 */
export type ReadmeCardProps = {
  hideIfNotFound?: boolean;
  maxHeight?: string | number;
};

/**
 * Props for the legacy MUI-based rendering of ReadmeCard.
 * @deprecated Use {@link ReadmeCardProps} instead.
 * @public
 */
export type ReadmeCardLegacyProps = {
  /** @deprecated Use the new {@link ReadmeCardProps} instead. */
  variant?: InfoCardVariants;
  /** @deprecated Use the new {@link ReadmeCardProps} instead. */
  maxHeight?: string | number;
  hideIfNotFound?: boolean;
};

function isLegacyProps(
  props: ReadmeCardProps | ReadmeCardLegacyProps,
): props is ReadmeCardLegacyProps {
  return 'variant' in props;
}

function OpenFullViewButton({
  onPress,
}: {
  onPress: () => void;
}): ReactElement {
  return (
    <TooltipTrigger>
      <ButtonIcon
        aria-label="Open full view"
        size="medium"
        variant="tertiary"
        icon={<RiFullscreenLine size={24} aria-hidden="true" />}
        onPress={onPress}
      />
      <Tooltip>Open full view</Tooltip>
    </TooltipTrigger>
  );
}

function LegacyReadmeCardLayout({
  variant = 'gridItem',
  maxHeight,
  action,
  children,
}: Pick<ReadmeCardLegacyProps, 'variant' | 'maxHeight'> & {
  action: ReactElement;
  children: ReactElement;
}): ReactElement {
  const fullHeight = variant === 'fullHeight';
  const height = fullHeight ? 'none' : maxHeight ?? '235px';
  const legacyMaxHeight =
    typeof height === 'number' && height !== 0 && height <= 1
      ? `${height * 100}%`
      : height;

  return (
    <InfoCard
      title="README"
      variant={variant}
      action={fullHeight ? undefined : action}
    >
      <div style={{ overflow: 'auto' }}>
        <Box style={{ maxHeight: legacyMaxHeight }}>{children}</Box>
      </div>
    </InfoCard>
  );
}

function ReadmeCardView(
  props: ReadmeCardProps | ReadmeCardLegacyProps,
): ReactElement | null {
  const { hideIfNotFound, maxHeight = '235px' } = props;
  const [isFullViewOpen, setIsFullViewOpen] = useFullViewParam();
  const readmeContent = useReadmeContent();

  if (
    hideIfNotFound &&
    readmeContent.error instanceof ResponseError &&
    readmeContent.error.statusCode === 404
  ) {
    return null;
  }

  const content = <ReadmeContent {...readmeContent} />;
  const fullViewButton = (
    <OpenFullViewButton onPress={() => setIsFullViewOpen(true)} />
  );

  return (
    <>
      {isLegacyProps(props) ? (
        <LegacyReadmeCardLayout
          variant={props.variant}
          maxHeight={props.maxHeight}
          action={fullViewButton}
        >
          {content}
        </LegacyReadmeCardLayout>
      ) : (
        <EntityInfoCard title="README" headerActions={fullViewButton}>
          <div style={{ overflow: 'auto', maxHeight }}>{content}</div>
        </EntityInfoCard>
      )}
      <ReadmeDialog
        open={isFullViewOpen}
        onClose={() => setIsFullViewOpen(false)}
        {...readmeContent}
      />
    </>
  );
}

export const ReadmeCard = (props: ReadmeCardProps | ReadmeCardLegacyProps) => (
  <ReadmeCardView key={isLegacyProps(props) ? 'legacy' : 'new'} {...props} />
);

import { ButtonLink, Tooltip, TooltipTrigger } from '@backstage/ui';
import { RiExternalLinkLine } from '@remixicon/react';

export const StatuspageLink = ({ url }: { url: string }) => (
  <TooltipTrigger>
    <ButtonLink
      aria-label="Go to our statuspage"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      variant="tertiary"
      size="small"
    >
      <RiExternalLinkLine size={16} aria-hidden />
    </ButtonLink>
    <Tooltip>Go to our statuspage</Tooltip>
  </TooltipTrigger>
);

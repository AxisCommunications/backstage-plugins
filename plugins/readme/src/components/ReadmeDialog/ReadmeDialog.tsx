import { Dialog, DialogBody, DialogHeader } from '@backstage/ui';
import { ReadmeContent } from '../ReadmeContent';
import type { ReadmeContentProps } from '../ReadmeContent/ReadmeContent';

type Props = {
  open: boolean;
  onClose: () => void;
} & ReadmeContentProps;

export const ReadmeDialog = ({ open, onClose, ...contentProps }: Props) => {
  return (
    <Dialog
      width="56.25rem"
      isOpen={open}
      onOpenChange={isOpen => {
        if (!isOpen) onClose();
      }}
    >
      <DialogHeader>README</DialogHeader>
      <DialogBody>
        <ReadmeContent {...contentProps} />
      </DialogBody>
    </Dialog>
  );
};

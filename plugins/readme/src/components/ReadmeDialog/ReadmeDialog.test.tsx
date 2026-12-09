import { ReadmeDialog } from './ReadmeDialog';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderInTestApp } from '@backstage/test-utils';
import mockedReadmeContent from '../../../dev/__fixtures__/mockedReadmeContent.json';

describe('ReadmeDialog', () => {
  it.each(['Close button', 'Escape'] as const)(
    'dismisses via %s',
    async method => {
      const user = userEvent.setup();
      const onClose = jest.fn();
      await renderInTestApp(
        <ReadmeDialog
          open
          onClose={onClose}
          content={mockedReadmeContent as [string, string]}
          loading={false}
          error={undefined}
          location="https://example.com/README.md"
        />,
      );
      expect(
        screen.getByRole('dialog', { name: 'README' }),
      ).toBeInTheDocument();
      if (method === 'Close button') {
        await user.click(screen.getByRole('button', { name: 'Close' }));
      } else {
        await user.keyboard('{Escape}');
      }
      expect(onClose).toHaveBeenCalledTimes(1);
    },
  );
});

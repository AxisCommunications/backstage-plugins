import { stripHtmlComments } from './stripHtmlComments';

describe('stripHtmlComments', () => {
  it('removes single-line and multi-line HTML comments', () => {
    const content = [
      '# Title',
      '',
      '<!-- hidden -->',
      'Visible text <!-- also hidden --> remains.',
      '<!--',
      'hidden over',
      'multiple lines',
      '-->',
      'After the comment.',
    ].join('\n');

    expect(stripHtmlComments(content)).toBe(
      [
        '# Title',
        '',
        '',
        'Visible text  remains.',
        '',
        'After the comment.',
      ].join('\n'),
    );
  });

  it('keeps comments in fenced code blocks', () => {
    const content = [
      'Before',
      '',
      '```html',
      '<!-- example -->',
      '```',
      '',
      'After <!-- hidden -->',
    ].join('\n');

    expect(stripHtmlComments(content)).toContain('<!-- example -->');
    expect(stripHtmlComments(content)).not.toContain('<!-- hidden -->');
  });

  it('keeps comments in inline code spans', () => {
    const content = 'Use `<!-- example -->` in HTML. <!-- hidden --> Done.';

    expect(stripHtmlComments(content)).toBe(
      'Use `<!-- example -->` in HTML.  Done.',
    );
  });

  it('removes an unclosed comment and the rest of the document', () => {
    expect(stripHtmlComments('Visible\n<!-- hidden')).toBe('Visible\n');
  });
});

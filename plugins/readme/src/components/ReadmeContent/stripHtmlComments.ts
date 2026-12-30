const FENCE_PATTERN = /^ {0,3}(`{3,}|~{3,})/;

function findClosingBackticks(
  content: string,
  start: number,
  length: number,
): number {
  let index = start;

  while (index < content.length) {
    const next = content.indexOf('`', index);
    if (next === -1) {
      return -1;
    }

    let end = next;
    while (end < content.length && content[end] === '`') {
      end += 1;
    }

    if (end - next === length) {
      return end;
    }
    index = end;
  }

  return -1;
}

function stripHtmlCommentsOutsideCode(content: string): string {
  let result = '';
  let index = 0;

  while (index < content.length) {
    if (content[index] === '`') {
      let end = index;
      while (end < content.length && content[end] === '`') {
        end += 1;
      }

      const closingEnd = findClosingBackticks(content, end, end - index);
      if (closingEnd !== -1) {
        result += content.slice(index, closingEnd);
        index = closingEnd;
        continue;
      }
    }

    if (content.startsWith('<!--', index)) {
      const commentEnd = content.indexOf('-->', index + 4);
      if (commentEnd === -1) {
        break;
      }
      index = commentEnd + 3;
      continue;
    }

    result += content[index];
    index += 1;
  }

  return result;
}

/**
 * Removes HTML comments from Markdown before rendering, matching how
 * GitHub renders README files. Comments inside fenced code blocks and
 * inline code spans are examples rather than comments, so they are kept.
 */
export function stripHtmlComments(content: string): string {
  const lines = content.split(/(?<=\n)/);
  let result = '';
  let outsideCode = '';
  let fence: { marker: string; length: number } | undefined;

  const flushOutsideCode = () => {
    result += stripHtmlCommentsOutsideCode(outsideCode);
    outsideCode = '';
  };

  for (const line of lines) {
    const fenceMatch = FENCE_PATTERN.exec(line);

    if (!fence && fenceMatch) {
      flushOutsideCode();
      fence = {
        marker: fenceMatch[1][0],
        length: fenceMatch[1].length,
      };
      result += line;
      continue;
    }

    if (
      fence &&
      fenceMatch &&
      fenceMatch[1][0] === fence.marker &&
      fenceMatch[1].length >= fence.length
    ) {
      fence = undefined;
      result += line;
      continue;
    }

    if (fence) {
      result += line;
    } else {
      outsideCode += line;
    }
  }

  flushOutsideCode();
  return result;
}

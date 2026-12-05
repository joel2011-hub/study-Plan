import { Fragment, type ReactNode } from 'react';

interface RichInlineTextProps {
  text: string;
}

function renderInlineNodes(text: string, keyPrefix: string, depth = 0): ReactNode[] {
  if (!text) return [];
  if (depth >= 4) return [text];

  const nodes: ReactNode[] = [];
  let i = 0;
  let plainBuffer = '';

  const flushPlain = () => {
    if (plainBuffer) {
      nodes.push(<Fragment key={`${keyPrefix}-t-${nodes.length}`}>{plainBuffer}</Fragment>);
      plainBuffer = '';
    }
  };

  while (i < text.length) {
    const ch = text[i];

    // 1. Inline code: `...`
    if (ch === '`') {
      const end = text.indexOf('`', i + 1);
      if (end > i + 1) {
        flushPlain();
        nodes.push(
          <code
            key={`${keyPrefix}-c-${nodes.length}`}
            className="px-1.5 py-0.5 mx-0.5 rounded-md bg-rose-100/80 dark:bg-pink-950/70 font-mono text-[0.9em] border border-rose-200/70 dark:border-pink-400/20"
          >
            {text.slice(i + 1, end)}
          </code>,
        );
        i = end + 1;
        continue;
      }
    }

    // 2. Bold / Bold-Italic: ***...*** or **...** (including **bold *italic***)
    if (ch === '*' && text[i + 1] === '*') {
      // 2a. Check for symmetric ***bold+italic*** (no standalone single * before closing ***)
      if (text[i + 2] === '*' && text[i + 3] && text[i + 3] !== '*' && text[i + 3] !== ' ') {
        let p = i + 3;
        let sawSingleStar = false;
        let tripleEnd = -1;
        while (p < text.length) {
          if (text[p] === '`') {
            const codeEnd = text.indexOf('`', p + 1);
            if (codeEnd !== -1) {
              p = codeEnd + 1;
              continue;
            }
          }
          if (text[p] === '*') {
            let run = 0;
            while (text[p + run] === '*') run += 1;
            if (run === 1) {
              sawSingleStar = true;
              p += 1;
              continue;
            }
            if (run >= 3 && !sawSingleStar && text[p - 1] !== ' ') {
              tripleEnd = p;
              break;
            }
            p += run;
            continue;
          }
          p += 1;
        }
        if (tripleEnd > i + 3) {
          const inner = text.slice(i + 3, tripleEnd);
          flushPlain();
          nodes.push(
            <strong key={`${keyPrefix}-bi-${nodes.length}`} className="font-semibold">
              <em className="italic">
                {renderInlineNodes(inner, `${keyPrefix}-bi-${nodes.length}`, depth + 1)}
              </em>
            </strong>,
          );
          i = tripleEnd + 3;
          continue;
        }
      }

      // 2b. Standard **...** (tracking inner *italic* and `code` spans so *** closes * then **)
      let p = i + 2;
      let italicOpen = false;
      let boldEnd = -1;
      let fallbackEnd = -1;
      while (p < text.length) {
        if (text[p] === '`') {
          const codeEnd = text.indexOf('`', p + 1);
          if (codeEnd !== -1) {
            p = codeEnd + 1;
            continue;
          }
        }
        if (text[p] === '*') {
          let run = 0;
          while (text[p + run] === '*') run += 1;
          if (run === 1) {
            if (!italicOpen && text[p + 1] && text[p + 1] !== ' ') {
              italicOpen = true;
            } else if (italicOpen && text[p - 1] !== ' ') {
              italicOpen = false;
            }
            p += 1;
            continue;
          }
          if (run === 2) {
            if (fallbackEnd === -1 && p > i + 2) fallbackEnd = p;
            if (!italicOpen && p > i + 2) {
              boldEnd = p;
              break;
            }
            p += 2;
            continue;
          }
          // run >= 3
          if (fallbackEnd === -1 && p > i + 2) fallbackEnd = p;
          if (italicOpen && text[p - 1] !== ' ') {
            boldEnd = p + 1;
            break;
          }
          if (!italicOpen && p > i + 2) {
            boldEnd = p;
            break;
          }
          p += run;
          continue;
        }
        p += 1;
      }

      const resolvedEnd = boldEnd !== -1 ? boldEnd : fallbackEnd;
      if (resolvedEnd > i + 2) {
        const inner = text.slice(i + 2, resolvedEnd);
        if (!inner.startsWith(' ') && !inner.endsWith(' ')) {
          flushPlain();
          nodes.push(
            <strong key={`${keyPrefix}-b-${nodes.length}`} className="font-semibold">
              {renderInlineNodes(inner, `${keyPrefix}-b-${nodes.length}`, depth + 1)}
            </strong>,
          );
          i = resolvedEnd + 2;
          continue;
        }
      }
    }

    // 3. Italic: *...* (must not be ** and must not have padding spaces like `2 * 3`)
    if (ch === '*' && text[i + 1] !== '*' && text[i + 1] !== ' ') {
      let searchFrom = i + 1;
      let end = -1;
      while (searchFrom < text.length) {
        const candidate = text.indexOf('*', searchFrom);
        if (candidate === -1) break;
        if (text[candidate + 1] === '*') {
          // Skip past closing/opening ** inside italic search
          searchFrom = candidate + 2;
          continue;
        }
        if (candidate > i + 1 && text[candidate - 1] !== ' ') {
          end = candidate;
          break;
        }
        searchFrom = candidate + 1;
      }
      if (end > i + 1) {
        const inner = text.slice(i + 1, end);
        flushPlain();
        nodes.push(
          <em key={`${keyPrefix}-i-${nodes.length}`} className="italic">
            {renderInlineNodes(inner, `${keyPrefix}-i-${nodes.length}`, depth + 1)}
          </em>,
        );
        i = end + 1;
        continue;
      }
    }

    plainBuffer += ch;
    i += 1;
  }

  flushPlain();
  return nodes;
}

/**
 * Safely renders lightweight inline emphasis (**bold**, *italic*, `code`)
 * from curriculum prompts, lessons, flashcards, and explanations using pure React nodes.
 */
export function RichInlineText({ text }: RichInlineTextProps) {
  if (!text) return null;
  return <>{renderInlineNodes(text, 'ri')}</>;
}

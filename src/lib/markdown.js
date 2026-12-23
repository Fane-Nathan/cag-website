// Small Markdown to HTML converter for model answers.
// The text can hold anything a crawled page put there, so it is escaped first
// and only the tags written below ever reach the page.

const escapeHtml = text =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const inline = text =>
  text
    .split(/(`[^`]+`)/)
    .map(part =>
      /^`[^`]+`$/.test(part)
        ? `<code>${part.slice(1, -1)}</code>`
        : part
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*([^*\s][^*]*)\*/g, '<em>$1</em>')
    )
    .join('');

export function markdownToHtml(source) {
  if (!source) return '';
  const html = [];
  let list = null;
  let code = null;

  const closeList = () => {
    if (list) html.push(`</${list}>`);
    list = null;
  };

  for (const line of escapeHtml(source).split('\n')) {
    const text = line.trim();

    if (text.startsWith('```')) {
      if (code) {
        html.push(`<pre><code>${code.join('\n')}</code></pre>`);
        code = null;
      } else {
        closeList();
        code = [];
      }
      continue;
    }
    if (code) {
      code.push(line);
      continue;
    }
    if (!text) continue;

    const item = text.match(/^(?:([*-])|\d+\.)\s+(.+)/);
    if (item) {
      const type = item[1] ? 'ul' : 'ol';
      if (list !== type) {
        closeList();
        html.push(`<${type}>`);
        list = type;
      }
      html.push(`<li>${inline(item[2])}</li>`);
      continue;
    }
    closeList();

    const heading = text.match(/^(#{1,3})\s+(.+)/);
    if (heading) {
      const level = heading[1].length;
      html.push(`<h${level}>${inline(heading[2])}</h${level}>`);
    } else {
      html.push(`<p>${inline(text)}</p>`);
    }
  }

  if (code) html.push(`<pre><code>${code.join('\n')}</code></pre>`);
  closeList();
  return html.join('');
}

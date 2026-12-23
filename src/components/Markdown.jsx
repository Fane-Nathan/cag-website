import { markdownToHtml } from '../lib/markdown';

// markdownToHtml escapes the text before it adds any tags.
export default function Markdown({ content }) {
  return (
    <div
      className="markdown-content"
      dangerouslySetInnerHTML={{ __html: markdownToHtml(content) }}
    />
  );
}

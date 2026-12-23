// Turns arXiv's Atom feed into plain objects. Used by api/arxiv.js.

const SORTS = ['relevance', 'lastUpdatedDate', 'submittedDate'];

const clamp = (value, low, high, fallback) => {
  const number = Number.parseInt(value, 10);
  return Number.isNaN(number)
    ? fallback
    : Math.min(Math.max(number, low), high);
};

export function readParams({ q, max, start, sort }) {
  const query = String(q ?? '').trim();
  if (!query || query.length > 200) return null;
  return {
    query,
    max: clamp(max, 1, 50, 10),
    start: clamp(start, 0, 1000, 0),
    sort: SORTS.includes(sort) ? sort : 'relevance',
  };
}

// Words arXiv doesn't index. Asking for one of them can empty the results.
const SKIPPED = new Set(
  'a an and as at by for from in is of on or the to with'.split(' ')
);

// arXiv joins plain words with OR, so "reinforcement learning" would bring any
// paper with either word. Ask for all of them, and keep "quoted phrases" and
// words with a hyphen whole.
// A query already in arXiv's own syntax (au:hinton, a AND b) goes as it is.
export function searchQuery(text) {
  if (/\b(ti|au|abs|co|jr|cat|rn|id|all):|\b(AND|OR|ANDNOT)\b/.test(text)) {
    return text;
  }
  const terms = (text.match(/"[^"]+"|[^\s"]+/g) ?? [])
    .map(term =>
      term.startsWith('"')
        ? term
        : term.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}+#]+$/gu, '')
    )
    .filter(Boolean);
  const useful = terms.filter(term => !SKIPPED.has(term.toLowerCase()));
  return (useful.length ? useful : terms)
    .map(term => (/^[^"].*-/.test(term) ? `all:"${term}"` : `all:${term}`))
    .join(' AND ');
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };

const decode = text =>
  text
    .replace(/&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi, (match, dec, hex, name) => {
      if (dec) return String.fromCodePoint(Number(dec));
      if (hex) return String.fromCodePoint(Number.parseInt(hex, 16));
      return ENTITIES[name] ?? match;
    })
    .replace(/\s+/g, ' ')
    .trim();

const tag = (xml, name) =>
  decode(
    xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))?.[1] ?? ''
  );

export function parseFeed(xml) {
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
  return {
    total: Number(tag(xml, 'opensearch:totalResults')) || 0,
    papers: entries.map(entry => {
      const id = tag(entry, 'id').replace(/^https?:\/\/arxiv\.org\/abs\//, '');
      return {
        id,
        title: tag(entry, 'title'),
        summary: tag(entry, 'summary'),
        published: tag(entry, 'published'),
        authors: [...entry.matchAll(/<author>([\s\S]*?)<\/author>/g)].map(m =>
          tag(m[1], 'name')
        ),
        categories: [...entry.matchAll(/<category[^>]*\bterm="([^"]+)"/g)].map(
          m => m[1]
        ),
        url: `https://arxiv.org/abs/${id}`,
        pdfUrl: `https://arxiv.org/pdf/${id}`,
      };
    }),
  };
}

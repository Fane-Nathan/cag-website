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

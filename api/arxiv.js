// Vercel function: searches arXiv and returns JSON.
// arXiv's own API sends no CORS headers, so a browser can't call it directly.
import { parseFeed, readParams, searchQuery } from '../src/lib/arxiv.js';

export default async function handler(req, res) {
  const params = readParams(req.query ?? {});
  if (!params) {
    res
      .status(400)
      .json({ error: 'Please enter a search of 1 to 200 characters.' });
    return;
  }

  const url = `https://export.arxiv.org/api/query?${new URLSearchParams({
    search_query: searchQuery(params.query),
    start: String(params.start),
    max_results: String(params.max),
    sortBy: params.sort,
    sortOrder: 'descending',
  })}`;

  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
    if (!response.ok) throw new Error(`arXiv answered ${response.status}`);
    const result = parseFeed(await response.text());
    // Same search within the hour comes from Vercel's cache, not from arXiv.
    res.setHeader(
      'Cache-Control',
      's-maxage=3600, stale-while-revalidate=86400'
    );
    res.status(200).json(result);
  } catch (error) {
    console.error('arXiv search failed:', error);
    res
      .status(502)
      .json({ error: "arXiv didn't answer. Please try again in a minute." });
  }
}

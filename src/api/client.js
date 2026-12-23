// Calls to a running CAG-Project server, and to this site's own arXiv search.

const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);

// The public site has no CAG server behind it, so it never calls one unless
// VITE_API_URL names it.
export const cagServer =
  import.meta.env.VITE_API_URL || (isLocal ? 'http://localhost:8000' : null);

async function request(url, options) {
  const response = await fetch(url, options);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail = data.error ?? data.detail;
    throw new Error(
      typeof detail === 'string'
        ? detail
        : `The server answered with an error (${response.status}).`
    );
  }
  return data;
}

export const checkServer = () => request(`${cagServer}/health`);

export const askAboutPage = ({ url, query, useCache }) =>
  request(`${cagServer}/cag`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url, query, use_cache: useCache }),
  });

export const searchArxiv = ({ query, max, sort, start = 0 }) =>
  request(`/api/arxiv?${new URLSearchParams({ q: query, max, sort, start })}`);

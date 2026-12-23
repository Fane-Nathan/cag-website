import { useState } from 'react';
import { searchArxiv } from '../api/client';
import './ArxivDemo.css';

const exampleSearches = [
  'in-context reinforcement learning',
  'retrieval-augmented generation',
  'sensor faults robot control',
  'Indonesian summarization',
];

function ArxivDemo() {
  const [query, setQuery] = useState('');
  const [max, setMax] = useState(10);
  const [sort, setSort] = useState('relevance');
  // The search on screen: "Load more" repeats it even if the form has changed.
  const [search, setSearch] = useState(null);
  const [papers, setPapers] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const run = async (next, start) => {
    setLoading(true);
    setError(null);
    try {
      const result = await searchArxiv({ ...next, start });
      setSearch(next);
      setTotal(result.total);
      setPapers(prev => (start ? [...prev, ...result.papers] : result.papers));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = e => {
    e.preventDefault();
    run({ query: query.trim(), max, sort }, 0);
  };

  return (
    <div className="arxiv-demo">
      <div className="arxiv-demo-left">
        <div className="search-form-box">
          <div className="demo-header">
            <h2>arXiv Search</h2>
            <p className="demo-description">
              Search papers on arXiv and read their abstracts here.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="search-form" id="arxiv-form">
            <div className="form-group">
              <label htmlFor="searchQuery">Search:</label>
              <input
                type="text"
                id="searchQuery"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="e.g., machine learning, quantum computing"
                maxLength={200}
                required
              />
            </div>

            <div className="search-options">
              <div className="form-group">
                <label htmlFor="maxResults">Results per page:</label>
                <select
                  id="maxResults"
                  value={max}
                  onChange={e => setMax(Number(e.target.value))}
                  className="form-select"
                >
                  <option value={10}>10 papers</option>
                  <option value={25}>25 papers</option>
                  <option value={50}>50 papers</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="sortBy">Sort by:</label>
                <select
                  id="sortBy"
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  className="form-select"
                >
                  <option value="relevance">Relevance</option>
                  <option value="lastUpdatedDate">Last updated</option>
                  <option value="submittedDate">Date submitted</option>
                </select>
              </div>
            </div>
          </form>

          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}

          {search && (
            <div className="search-results">
              <div className="results-header">
                <h3>Results</h3>
                <div className="results-info">
                  <span className="results-count">
                    Showing {papers.length} of {total.toLocaleString('en')}{' '}
                    papers
                  </span>{' '}
                  <span className="results-query">
                    for &quot;{search.query}&quot;
                  </span>
                </div>
              </div>

              <div className="papers-list">
                {papers.map(paper => (
                  <div key={paper.id} className="paper-card">
                    <h4 className="paper-title">{paper.title}</h4>
                    <p className="paper-authors">
                      <strong>Authors:</strong> {paper.authors.join(', ')}
                    </p>
                    <p className="paper-summary">{paper.summary}</p>
                    <div className="paper-metadata">
                      <div className="metadata-item">
                        <span className="metadata-label">ID:</span>
                        <span className="metadata-value">{paper.id}</span>
                      </div>
                      <div className="metadata-item">
                        <span className="metadata-label">Published:</span>
                        <span className="metadata-value">
                          {paper.published.slice(0, 10)}
                        </span>
                      </div>
                      <div className="metadata-item categories-item">
                        <span className="metadata-label">Categories:</span>
                        <div className="categories-list">
                          {paper.categories.map(category => (
                            <span key={category} className="category-tag">
                              {category}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="paper-actions">
                      <a
                        href={paper.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pdf-link"
                      >
                        View on arXiv
                      </a>
                      <a
                        href={paper.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pdf-link"
                      >
                        View PDF
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {papers.length > 0 && papers.length < total && (
                <div className="load-more-section">
                  <button
                    onClick={() => run(search, papers.length)}
                    disabled={loading}
                    className="load-more-button"
                  >
                    {loading ? 'Loading...' : 'Load more papers'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="arxiv-demo-right">
        <div className="categories-search-box">
          <div className="examples">
            <h3>Example searches:</h3>
            {exampleSearches.map(example => (
              <button
                key={example}
                onClick={() => setQuery(example)}
                className="example-button"
              >
                {example}
              </button>
            ))}
          </div>

          <div className="search-action">
            <button
              type="submit"
              form="arxiv-form"
              disabled={loading || !query.trim()}
              className="submit-button analyze-button"
            >
              {loading ? 'Searching...' : 'Search arXiv'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ArxivDemo;

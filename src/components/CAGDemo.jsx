import { useState, useEffect, useRef } from 'react';
import { askAboutPage, cagServer, checkServer } from '../api/client';
import Markdown from './Markdown';
import './CAGDemo.css';

function CAGDemo() {
  const [url, setUrl] = useState('');
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [useCache, setUseCache] = useState(true);
  const [connectionStatus, setConnectionStatus] = useState(
    cagServer ? 'checking' : 'disconnected'
  );
  const demoRef = useRef(null);

  useEffect(() => {
    if (!cagServer) return;
    checkServer()
      .then(() => setConnectionStatus('connected'))
      .catch(() => setConnectionStatus('disconnected'));
  }, []);

  // Dynamic sizing based on content
  useEffect(() => {
    if (demoRef.current && result) {
      const responseLength = result.response?.length || 0;
      const urlLength = result.url?.length || 0;
      const totalContentLength = responseLength + urlLength;

      // Remove existing content-based classes
      demoRef.current.classList.remove('has-long-content', 'has-short-content');

      // Add appropriate class based on content length
      if (totalContentLength > 1000) {
        demoRef.current.classList.add('has-long-content');
      } else if (totalContentLength < 300) {
        demoRef.current.classList.add('has-short-content');
      }
    }
  }, [result]);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      setResult(await askAboutPage({ url, query, useCache }));
      setConnectionStatus('connected');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const exampleQueries = [
    {
      url: 'https://en.wikipedia.org/wiki/Artificial_intelligence',
      query: 'What are the main applications of artificial intelligence?',
    },
    {
      url: 'https://en.wikipedia.org/wiki/Reinforcement_learning',
      query: 'How does reinforcement learning differ from supervised learning?',
    },
  ];

  const loadExample = example => {
    setUrl(example.url);
    setQuery(example.query);
  };

  return (
    <div className="cag-demo" ref={demoRef}>
      <div className="cag-demo-left">
        <div className="demo-form-box">
          <div className="demo-header">
            <h2>CAG Sandbox</h2>
            <div className="connection-status">
              CAG server:
              <span className={`status-${connectionStatus}`}>
                {connectionStatus === 'checking' && ' Checking...'}
                {connectionStatus === 'connected' && ' Connected'}
                {connectionStatus === 'disconnected' && ' Not connected'}
              </span>
            </div>
            <p className="demo-description">
              Enter a page and a question about it. The server crawls the page,
              asks Gemini, and keeps both the page and the answer in Redis for
              next time.
            </p>
            {connectionStatus === 'disconnected' && (
              <div className="demo-notice">
                <p>
                  The sandbox needs a CAG server, and this site doesn&apos;t
                  host one. To try it, start{' '}
                  <a
                    href="https://github.com/Fane-Nathan/CAG-Project"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    CAG-Project
                  </a>{' '}
                  on your computer, then run this site there with{' '}
                  <code>npm run dev</code>.
                </p>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="cag-form" id="cag-form">
            <div className="form-group">
              <label htmlFor="url">Website URL:</label>
              <input
                type="url"
                id="url"
                value={url}
                onChange={e => setUrl(e.target.value)}
                placeholder="https://example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="query">Your Question:</label>
              <textarea
                id="query"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="What would you like to know about this website's content?"
                rows="3"
                required
              />
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={useCache}
                  onChange={e => setUseCache(e.target.checked)}
                />
                Use caching for faster responses
              </label>
            </div>
          </form>

          {error && (
            <div className="error-message">
              <strong>Error:</strong> {error}
            </div>
          )}
        </div>

        {result && (
          <div className="result-container">
            <h3>Answer</h3>
            <div className="result-metadata">
              <div className="metadata-item">
                <span className="icon">🔗</span>
                <span className="label">URL:</span>
                <span className="value">
                  <a
                    href={result.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {result.url}
                  </a>
                </span>
              </div>

              <div className="metadata-item">
                <span className="icon">⚡</span>
                <span className="label">Processing Time:</span>
                <span className="value processing-time">
                  {result.processing_time?.toFixed(2)}s
                </span>
              </div>

              <div className="metadata-item">
                <span className="icon">💾</span>
                <span className="label">Cache Status:</span>
                <span className="value">
                  <span
                    className={`cache-badge ${result.crawl_cached ? 'cached' : 'not-cached'}`}
                  >
                    <span className="badge-icon">
                      {result.crawl_cached ? '✓' : '✗'}
                    </span>
                    Crawl
                  </span>
                  {' | '}
                  <span
                    className={`cache-badge ${result.llm_cached ? 'cached' : 'not-cached'}`}
                  >
                    <span className="badge-icon">
                      {result.llm_cached ? '✓' : '✗'}
                    </span>
                    LLM
                  </span>
                </span>
              </div>
            </div>
            <div className="result-content">
              <h4>Query: {result.query}</h4>
              <div className="response">
                <Markdown content={result.response} />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="cag-demo-right">
        <div className="examples-analyze-box">
          <div className="examples">
            <h3>Try these examples:</h3>
            {exampleQueries.map((example, index) => (
              <button
                key={index}
                onClick={() => loadExample(example)}
                className="example-button"
              >
                {example.query}
              </button>
            ))}
          </div>

          <div className="analyze-section">
            <button
              type="submit"
              form="cag-form"
              disabled={loading || connectionStatus !== 'connected'}
              className="submit-button analyze-button"
            >
              {loading ? 'Reading the page...' : 'Ask about this page'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CAGDemo;

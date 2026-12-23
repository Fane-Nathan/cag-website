import 'katex/dist/katex.min.css';
import { BlockMath, InlineMath } from 'react-katex';

function Overview() {
  return (
    <section id="overview">
      <h2>How it works</h2>
      <div className="overview-content">
        <div className="academic-section">
          <h3>One request, two caches</h3>
          <p>
            CAG-Project is a FastAPI service. A request to <code>/cag</code>{' '}
            names a page and a question, and goes through four steps:
          </p>
          <ul className="research-list">
            <li>
              <strong>Get the page:</strong> from Redis if it was crawled in the
              last two hours, otherwise by crawling it and turning it into
              Markdown.
            </li>
            <li>
              <strong>Build the prompt:</strong> the page, the question and, if
              asked for, the last five chat turns.
            </li>
            <li>
              <strong>Get the answer:</strong> from Redis if this exact prompt
              was answered in the last hour, otherwise from Gemini.
            </li>
            <li>
              <strong>Reply:</strong> with the answer, the time it took, and
              whether the page and the answer came from the cache.
            </li>
          </ul>
        </div>

        <div className="academic-section">
          <h3>What counts as a hit</h3>
          <p>
            Each entry is stored under a hash of its text, so a hit needs an
            exact match. For a prompt <InlineMath math="p" /> built from page{' '}
            <InlineMath math="d" /> and question <InlineMath math="q" />:
          </p>
          <div className="latex-formula">
            <BlockMath math="k = \mathrm{MD5}(\texttt{llm:} \,\|\, p(d, q))" />
          </div>
          <p>
            A question in other words has another key and goes to the model
            again, and so does the same question once the page has changed. That
            keeps answers from being mixed up, at the price of fewer hits than a
            cache that matches by meaning.
          </p>
        </div>

        <div className="academic-section">
          <h3>What a hit saves</h3>
          <p>
            With <InlineMath math="h" /> as the share of requests answered from
            the cache, the expected time per request is:
          </p>
          <div className="latex-formula">
            <BlockMath math="E[T] = h \cdot T_{\text{cache}} + (1 - h) \cdot (T_{\text{crawl}} + T_{\text{LLM}})" />
          </div>
          <p>
            A Redis read is far shorter than a crawl and a model call, so the
            gain depends almost only on <InlineMath math="h" />, which depends
            on how often people repeat a question. This project hasn&apos;t
            measured that on real traffic, so there is no figure for it here.
          </p>
        </div>

        <div className="academic-section">
          <h3>Limits</h3>
          <ul className="research-list">
            <li>
              <strong>Freshness:</strong> an answer can be up to an hour old,
              and the page behind it up to two hours older.
            </li>
            <li>
              <strong>Long pages:</strong> the whole page goes into the prompt,
              with no splitting or ranking of its parts.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Overview;

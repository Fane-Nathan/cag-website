import { Suspense, lazy, useState } from 'react';
import { FaBook, FaEnvelope, FaGithub } from 'react-icons/fa';
import ArxivDemo from './components/ArxivDemo';
import CAGDemo from './components/CAGDemo';
import Navbar from './components/Navbar';
import './HomePage.css';

// Loaded after the page itself, because KaTeX and three.js are large.
const Overview = lazy(() => import('./components/Overview'));
const WaveAnimation = lazy(() => import('./components/WaveAnimation'));

function Home({ setActiveSection }) {
  return (
    <section id="home">
      <h1>Cache-Augmented Generation</h1>
      <p className="subtitle">
        Ask a question about a web page. The page and the answer are both kept
        in Redis, so asking again needs no new crawl and no new model call.
      </p>

      <div className="feature-list">
        <div className="feature-card">
          <h3>Page cache</h3>
          <p>A crawled page is kept as Markdown for two hours.</p>
        </div>
        <div className="feature-card">
          <h3>Answer cache</h3>
          <p>
            The same question about the same page is answered from Redis for an
            hour.
          </p>
        </div>
        <div className="feature-card">
          <h3>Chat history</h3>
          <p>Follow-up questions can carry the last five turns with them.</p>
        </div>
      </div>

      <div className="cta-buttons">
        <button
          onClick={() => setActiveSection('arxiv-demo')}
          className="cta-button primary"
        >
          Search arXiv
        </button>
        <button
          onClick={() => setActiveSection('overview')}
          className="cta-button secondary"
        >
          How it works
        </button>
        <button
          onClick={() => setActiveSection('cag-demo')}
          className="cta-button secondary"
        >
          Open the sandbox
        </button>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact">
      <h2>Contact</h2>
      <div className="contact-content">
        <div className="contact-info">
          <div className="contact-item">
            <h3>
              <FaEnvelope /> Email
            </h3>
            <p>
              <a href="mailto:felnat.surjo@gmail.com" className="contact-link">
                felnat.surjo@gmail.com
              </a>
            </p>
          </div>
          <div className="contact-item">
            <h3>
              <FaGithub /> Code
            </h3>
            <p>
              <a
                href="https://github.com/Fane-Nathan/CAG-Project"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                CAG-Project
              </a>
            </p>
            <p className="contact-description">The server behind the sandbox</p>
          </div>
          <div className="contact-item">
            <h3>
              <FaBook /> Research Assistant
            </h3>
            <p>
              <a href="/docs/" className="contact-link">
                Read the docs
              </a>
            </p>
            <p className="contact-description">
              A related project: questions and answers over arXiv papers
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const sections = {
    home: <Home setActiveSection={setActiveSection} />,
    'cag-demo': (
      <section className="demo-container">
        <CAGDemo />
      </section>
    ),
    'arxiv-demo': (
      <section className="demo-container">
        <ArxivDemo />
      </section>
    ),
    overview: <Overview />,
    contact: <Contact />,
  };

  return (
    <div className="homepage-container">
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />
      <Suspense fallback={null}>
        <WaveAnimation />
      </Suspense>
      <main className="content-container">
        <Suspense fallback={null}>{sections[activeSection]}</Suspense>
      </main>
    </div>
  );
}

export default App;

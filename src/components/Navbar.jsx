import './Navbar.css';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'cag-demo', label: 'Sandbox' },
  { id: 'arxiv-demo', label: 'arXiv Search' },
  { id: 'overview', label: 'Overview' },
  { id: 'contact', label: 'Contact' },
];

function Navbar({ activeSection, setActiveSection }) {
  return (
    <nav>
      <ul className="navbar-nav">
        {navItems.map(item => (
          <li key={item.id}>
            <button
              onClick={() => setActiveSection(item.id)}
              className={activeSection === item.id ? 'active' : ''}
              aria-current={activeSection === item.id ? 'page' : undefined}
            >
              {item.label}
            </button>
          </li>
        ))}
        <li>
          <a href="/docs/">Docs</a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;

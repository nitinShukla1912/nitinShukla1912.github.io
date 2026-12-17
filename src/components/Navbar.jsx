import React, { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'publications', label: 'Publications' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'patents', label: 'Patents' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return;

    const handleScroll = () => {
      const scrollY = window.scrollY + 120;
      let current = 'home';
      for (const sec of sections) {
        if (sec.offsetTop <= scrollY) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a href="#home" className="brand" onClick={closeMenu}>
          Nitin B. Shukla
        </a>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setIsOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          <span className="burger" />
        </button>

        <nav className={`nav ${isOpen ? 'open' : ''}`} aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeId === item.id ? 'active' : ''}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://scholar.google.com/citations?user=5bz5rmAAAAAJ&hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-cta"
            onClick={closeMenu}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3z" />
              <path d="M5 13.18v4L12 21l7-3.82v-4" />
            </svg>
            Scholar
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
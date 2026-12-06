import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import layoutParts from '../generated/layoutParts.json';
import { handleInternalLinkClick } from '../utils/navigation';

export function Header({ searchIndex }) {
  const containerRef = useRef(null);
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onClick = (e) => {
      // Handle search modal open/close buttons
      if (e.target.closest('[data-search-open], [data-search-toggler], [aria-controls*="search"], .js-search-toggle')) {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }
      if (e.target.closest('[data-search-close]')) {
        e.preventDefault();
        setSearchOpen(false);
        return;
      }

      // Handle mobile menu toggle
      const menuBtn = e.target.closest('[data-menu-toggle], .c-header_burger');
      if (menuBtn) {
        e.preventDefault();
        document.documentElement.classList.toggle('has-menu-open');
        return;
      }

      // Handle family modal toggle
      const familyBtn = e.target.closest('[data-family-modal-toggle]');
      if (familyBtn) {
        e.preventDefault();
        document.documentElement.classList.toggle('has-family-modal-open');
        return;
      }

      // Handle desktop nav dropdowns
      const navBtn = e.target.closest('.c-header-nav_button[aria-controls]');
      if (navBtn) {
        e.preventDefault();
        const expanded = navBtn.getAttribute('aria-expanded') === 'true';
        el.querySelectorAll('.c-header-nav_button[aria-expanded="true"]').forEach((btn) => {
          btn.setAttribute('aria-expanded', 'false');
        });
        navBtn.setAttribute('aria-expanded', String(!expanded));
        return;
      }

      handleInternalLinkClick(e, navigate, () => {
        document.documentElement.classList.remove('has-menu-open', 'has-family-modal-open');
        setSearchOpen(false);
      });
    };

    const onSubmit = (e) => {
      const form = e.target.closest('form');
      if (!form) return;
      const input = form.querySelector('input[type="search"], input[name="s"]');
      if (input) {
        e.preventDefault();
        setSearchQuery(input.value);
        setSearchOpen(true);
      }
    };

    el.addEventListener('click', onClick);
    el.addEventListener('submit', onSubmit);
    return () => {
      el.removeEventListener('click', onClick);
      el.removeEventListener('submit', onSubmit);
    };
  }, [navigate]);

  const trimmed = searchQuery.trim().toLowerCase();
  const matches = trimmed
    ? searchIndex.filter(
        (item) =>
          item.title.toLowerCase().includes(trimmed) ||
          item.route.toLowerCase().includes(trimmed)
      ).slice(0, 12)
    : [];

  return (
    <>
      <div
        ref={containerRef}
        dangerouslySetInnerHTML={{ __html: layoutParts.headerArea }}
      />
      {searchOpen && (
        <div className="react-search-overlay" role="dialog" aria-modal="true" aria-label="Search">
          <div className="react-search-box">
            <div className="react-search-header">
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for a page or article..."
                className="react-search-input"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="react-search-close"
              >
                Close
              </button>
            </div>
            <div className="react-search-results">
              {trimmed && matches.length === 0 && (
                <p className="react-search-empty">No results for “{searchQuery}”.</p>
              )}
              {matches.map((m) => (
                <a
                  key={m.route}
                  href={m.route}
                  className="react-search-item"
                  onClick={(e) => {
                    e.preventDefault();
                    setSearchOpen(false);
                    navigate(m.route);
                  }}
                >
                  <span className="react-search-title">{m.title}</span>
                  <span className="react-search-route">{m.route}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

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

    const closeDropdowns = () => {
      el.querySelectorAll('.c-header-nav_button[aria-expanded="true"]').forEach((btn) => {
        btn.setAttribute('aria-expanded', 'false');
      });
      el.querySelectorAll('.c-header-dropdown.is-active').forEach((dd) => {
        dd.classList.remove('is-active');
      });
      document.documentElement.classList.remove('has-header-dropdown-open');
    };

    const onClick = (e) => {
      // Search modal open/close
      if (e.target.closest('[data-search-toggler], [data-search-open]')) {
        e.preventDefault();
        closeDropdowns();
        setSearchOpen((prev) => !prev);
        return;
      }
      if (e.target.closest('[data-search-close]')) {
        e.preventDefault();
        setSearchOpen(false);
        return;
      }

      // Mobile menu toggle
      const menuBtn = e.target.closest('[data-menu-toggler], .c-header_burger');
      if (menuBtn) {
        e.preventDefault();
        closeDropdowns();
        const isOpen = document.documentElement.classList.toggle('has-menu-open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
        return;
      }

      // Family modal toggle
      const familyBtn = e.target.closest('[data-family-modal-toggler]');
      if (familyBtn) {
        e.preventDefault();
        document.documentElement.classList.toggle('has-family-modal-open');
        return;
      }

      // Desktop nav dropdowns
      const navBtn = e.target.closest('.c-header-nav_button[aria-controls]');
      if (navBtn) {
        e.preventDefault();
        const wasExpanded = navBtn.getAttribute('aria-expanded') === 'true';
        closeDropdowns();
        if (!wasExpanded) {
          navBtn.setAttribute('aria-expanded', 'true');
          // Find matching dropdown target by index in data-header-dropdown-N-toggler
          const attr = [...navBtn.attributes].find((a) => /^data-header-dropdown-(\d+)-toggler$/.test(a.name));
          if (attr) {
            const idx = attr.name.match(/^data-header-dropdown-(\d+)-toggler$/)[1];
            const target = el.querySelector(`[data-header-dropdown-${idx}-target]`);
            if (target) target.classList.add('is-active');
          }
          document.documentElement.classList.add('has-header-dropdown-open');
        }
        return;
      }

      handleInternalLinkClick(e, navigate, () => {
        closeDropdowns();
        document.documentElement.classList.remove('has-menu-open', 'has-family-modal-open');
        setSearchOpen(false);
      });
    };

    const onDocClick = (e) => {
      if (!el.contains(e.target)) {
        closeDropdowns();
      }
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeDropdowns();
        document.documentElement.classList.remove('has-menu-open', 'has-family-modal-open');
        setSearchOpen(false);
      }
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
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      el.removeEventListener('click', onClick);
      el.removeEventListener('submit', onSubmit);
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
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
        <div className="react-search-overlay" role="dialog" aria-modal="true" aria-label="Search" onClick={(e) => { if (e.target === e.currentTarget) setSearchOpen(false); }}>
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

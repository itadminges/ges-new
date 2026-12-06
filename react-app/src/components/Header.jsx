import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { SCHOOLS_DATA, OPERATIONAL_PILLARS } from '../data/gesData';

const FAMILY_TILES = [
  {
    title: 'GES Quality Education',
    href: '/',
    theme: 'theme-csa-corporation is-current',
    emblem: 'emblem-csa-corporation',
    image: null,
  },
  {
    title: 'Al Shomoukh International School',
    href: '/schools#sips',
    theme: 'theme-csa-secondaire-lachine',
    emblem: 'emblem-csa-secondaire-lachine',
    image: SCHOOLS_DATA[0].mainImg,
  },
  {
    title: 'Shomoukh ECE — Al Qurum',
    href: '/schools#qurum',
    theme: 'theme-csa-primaire-dorval',
    emblem: 'emblem-csa-primaire-dorval',
    image: SCHOOLS_DATA[1].mainImg,
  },
  {
    title: 'Shomoukh ECE — Al Mouj',
    href: '/schools#mouj',
    theme: 'theme-csa-primaire-outremont',
    emblem: 'emblem-csa-primaire-outremont',
    image: SCHOOLS_DATA[2].mainImg,
  },
  {
    title: 'Private Schools & PPP',
    href: '/operational',
    theme: 'theme-csa-secondaire-dorval',
    emblem: 'emblem-csa-secondaire-dorval',
    image: OPERATIONAL_PILLARS[0].img,
  },
  {
    title: 'Licensed Schools & Franchising',
    href: '/operational#licensed-schools',
    theme: 'theme-csa-collegial-lachine',
    emblem: 'emblem-csa-collegial-lachine',
    image: OPERATIONAL_PILLARS[2].img,
  },
];

const QUICK_SEARCH_SUGGESTIONS = [
  { label: 'About GES Quality Education', route: '/about' },
  { label: 'Our Schools & Campuses', route: '/schools' },
  { label: 'Operational Models', route: '/operational' },
  { label: 'Partner With Us', route: '/partner' },
  { label: 'In The News', route: '/news' },
  { label: 'Careers @ GES', route: '/careers' },
];

export function Header({ searchIndex = [] }) {
  const navigate = useNavigate();
  const location = useLocation();
  const headerRef = useRef(null);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [familyOpen, setFamilyOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Sync html classes used by csa-common CSS for modals and header dropdown
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('has-menu-open', menuOpen);
    root.classList.toggle('has-family-modal-open', familyOpen);
    root.classList.toggle('has-search-open', searchOpen);
    root.classList.toggle('has-header-dropdown-open', openDropdown !== null);
  }, [menuOpen, familyOpen, searchOpen, openDropdown]);

  // Close overlays on route change
  useEffect(() => {
    setOpenDropdown(null);
    setMenuOpen(false);
    setFamilyOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.hash]);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    const onDocClick = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMenuOpen(false);
        setFamilyOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const trimmed = searchQuery.trim().toLowerCase();
  const matches = trimmed
    ? searchIndex
        .filter(
          (item) =>
            item.title.toLowerCase().includes(trimmed) ||
            item.route.toLowerCase().includes(trimmed) ||
            (item.keywords && item.keywords.toLowerCase().includes(trimmed))
        )
        .slice(0, 12)
    : [];

  const goTo = (route) => {
    setOpenDropdown(null);
    setMenuOpen(false);
    setFamilyOpen(false);
    setSearchOpen(false);
    navigate(route);
  };

  return (
    <header ref={headerRef}>
      <div className="c-header theme-primary">
        <div className="skip-content">
          <a className="c-button-split -default -with-icon" href="#page-heading">
            <span className="c-button-split_label">Skip to main content</span>
            <span className="c-button-split_icon">
              <span className="c-icon c-button_icon_svg">
                <svg className="svg-chevron-down" aria-hidden="true">
                  <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#chevron-down" />
                </svg>
              </span>
            </span>
          </a>
        </div>

        <nav className="c-header_inner" aria-labelledby="header-main-nav">
          <span id="header-main-nav" className="sr-only">
            Main navigation
          </span>
          <div className="c-header_head">
            <button
              type="button"
              className="c-header_burger c-button-hover"
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
              onClick={() => setMenuOpen((p) => !p)}
            >
              <span className="c-button -small -icon -default">
                <span className="c-button_inner">
                  <span className="c-button_label">Open navigation</span>
                  <span className="c-button_icon -default">
                    <span className="c-icon c-button_icon_svg">
                      <svg className="svg-menu-burger" aria-hidden="true">
                        <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#menu-burger" />
                      </svg>
                    </span>
                  </span>
                </span>
              </span>
            </button>
            <Link to="/" className="c-header_logo">
              <img
                src="/assets/img/banner/ges-logo-internal.png"
                alt="GES Quality Education"
                className="c-header_logo-img"
                style={{ width: '115px', maxHeight: '46px', objectFit: 'contain', display: 'block' }}
              />
              <span className="sr-only">Return to the GES homepage</span>
            </Link>
          </div>

          <c-overflow-detector class="c-header_main">
            <ul className="c-header-nav">
              {/* Dropdown 1: About GES */}
              <li className="c-header-nav_item">
                <button
                  type="button"
                  className="c-header-nav_button -expandable"
                  aria-controls="primary_menu_submenu_0"
                  aria-expanded={openDropdown === 0}
                  onClick={() => setOpenDropdown((p) => (p === 0 ? null : 0))}
                >
                  About GES
                </button>
                <c-header-dropdown
                  class={`c-header-dropdown ${openDropdown === 0 ? 'is-open is-active' : ''}`}
                  id="primary_menu_submenu_0"
                  aria-hidden={openDropdown !== 0}
                >
                  <figure className="c-header-dropdown_visual">
                    <figure className="c-image -lazy-load -cover is-loaded" style={{ '--aspect-ratio': '360/240' }}>
                      <picture className="c-image_inner">
                        <img
                          width="360"
                          height="240"
                          className="c-image_img"
                          alt="Al Shomoukh International Private School Campus"
                          src="/assets/img/about/s1.jpg"
                          style={{ objectPosition: '50% 50%' }}
                        />
                      </picture>
                    </figure>
                  </figure>
                  <section className="c-header-dropdown_callout">
                    <span className="c-header-dropdown_callout-title">
                      Empowering minds through excellence since 2012
                    </span>
                    <Link
                      className="c-button -grey -with-icon c-header-dropdown_callout-button"
                      to="/about"
                      onClick={() => setOpenDropdown(null)}
                    >
                      <span className="c-button_inner">
                        <span className="c-button_label">About GES</span>
                        <span className="c-button_icon -default">
                          <span className="c-icon c-button_icon_svg">
                            <svg className="svg-arrow-right" aria-hidden="true">
                              <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#arrow-right" />
                            </svg>
                          </span>
                        </span>
                        <span className="c-button_icon -hover">
                          <span className="c-icon c-button_icon_svg">
                            <svg className="svg-arrow-right" aria-hidden="true">
                              <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#arrow-right" />
                            </svg>
                          </span>
                        </span>
                      </span>
                    </Link>
                  </section>
                  <ul className="c-header-dropdown_menu">
                    <li className="c-header-dropdown_menu-item">
                      <Link className="c-header-dropdown_menu-link" to="/vision" onClick={() => setOpenDropdown(null)}>
                        Vision, Mission &amp; ELEVATE
                      </Link>
                    </li>
                    <li className="c-header-dropdown_menu-item">
                      <Link className="c-header-dropdown_menu-link" to="/leadership" onClick={() => setOpenDropdown(null)}>
                        Executive Leadership
                      </Link>
                    </li>
                    <li className="c-header-dropdown_menu-item">
                      <Link className="c-header-dropdown_menu-link" to="/partner" onClick={() => setOpenDropdown(null)}>
                        Partner With Us
                      </Link>
                    </li>
                    <li className="c-header-dropdown_menu-item">
                      <Link className="c-header-dropdown_menu-link" to="/contact" onClick={() => setOpenDropdown(null)}>
                        Contact Us
                      </Link>
                    </li>
                  </ul>
                </c-header-dropdown>
              </li>

              {/* Dropdown 2: Schools & Models */}
              <li className="c-header-nav_item">
                <button
                  type="button"
                  className="c-header-nav_button -expandable"
                  aria-controls="primary_menu_submenu_1"
                  aria-expanded={openDropdown === 1}
                  onClick={() => setOpenDropdown((p) => (p === 1 ? null : 1))}
                >
                  Schools &amp; Models
                </button>
                <c-header-dropdown
                  class={`c-header-dropdown ${openDropdown === 1 ? 'is-open is-active' : ''}`}
                  id="primary_menu_submenu_1"
                  aria-hidden={openDropdown !== 1}
                >
                  <figure className="c-header-dropdown_visual">
                    <figure className="c-image -lazy-load -cover is-loaded" style={{ '--aspect-ratio': '360/240' }}>
                      <picture className="c-image_inner">
                        <img
                          width="360"
                          height="240"
                          className="c-image_img"
                          alt="GES Operational Models"
                          src="/assets/img/operational/s-1.jpg"
                          style={{ objectPosition: '50% 50%' }}
                        />
                      </picture>
                    </figure>
                  </figure>
                  <section className="c-header-dropdown_callout">
                    <span className="c-header-dropdown_callout-title">
                      World-class campuses and school management models in Oman
                    </span>
                    <Link
                      className="c-button -grey -with-icon c-header-dropdown_callout-button"
                      to="/schools"
                      onClick={() => setOpenDropdown(null)}
                    >
                      <span className="c-button_inner">
                        <span className="c-button_label">Our Schools</span>
                        <span className="c-button_icon -default">
                          <span className="c-icon c-button_icon_svg">
                            <svg className="svg-arrow-right" aria-hidden="true">
                              <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#arrow-right" />
                            </svg>
                          </span>
                        </span>
                        <span className="c-button_icon -hover">
                          <span className="c-icon c-button_icon_svg">
                            <svg className="svg-arrow-right" aria-hidden="true">
                              <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#arrow-right" />
                            </svg>
                          </span>
                        </span>
                      </span>
                    </Link>
                  </section>
                  <ul className="c-header-dropdown_menu">
                    <li className="c-header-dropdown_menu-item">
                      <Link className="c-header-dropdown_menu-link" to="/operational" onClick={() => setOpenDropdown(null)}>
                        Operational Models
                      </Link>
                    </li>
                    <li className="c-header-dropdown_menu-item">
                      <Link className="c-header-dropdown_menu-link" to="/schools#sips" onClick={() => setOpenDropdown(null)}>
                        Al Shomoukh International School
                      </Link>
                    </li>
                    <li className="c-header-dropdown_menu-item">
                      <Link className="c-header-dropdown_menu-link" to="/schools#qurum" onClick={() => setOpenDropdown(null)}>
                        Shomoukh ECE — Al Qurum
                      </Link>
                    </li>
                    <li className="c-header-dropdown_menu-item">
                      <Link className="c-header-dropdown_menu-link" to="/schools#mouj" onClick={() => setOpenDropdown(null)}>
                        Shomoukh ECE — Al Mouj
                      </Link>
                    </li>
                    <li className="c-header-dropdown_menu-item">
                      <Link className="c-header-dropdown_menu-link" to="/partner" onClick={() => setOpenDropdown(null)}>
                        Accreditations &amp; Partners
                      </Link>
                    </li>
                  </ul>
                </c-header-dropdown>
              </li>

              <li className="c-header-nav_item">
                <Link className="c-header-nav_link" to="/news">
                  In The News
                </Link>
              </li>

              <li className="c-header-nav_item">
                <Link className="c-header-nav_link" to="/careers">
                  Careers
                </Link>
              </li>

              <li className="c-header-nav_item">
                <Link className="c-header-nav_link" to="/contact">
                  Contact
                </Link>
              </li>
            </ul>
          </c-overflow-detector>

          <div className="c-header_secondary">
            <button
              className="c-button-split -default -with-icon c-header_search"
              type="button"
              onClick={() => setSearchOpen((p) => !p)}
              aria-expanded={searchOpen}
              aria-controls="search-modal"
            >
              <span className="c-button-split_label">Search</span>
              <span className="c-button-split_icon">
                <span className="c-icon c-button-split_icon_svg">
                  <svg className="svg-search" aria-hidden="true">
                    <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#search" />
                  </svg>
                </span>
              </span>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Navigation Drawer */}
      <c-modal
        id="main-navigation"
        data-name="menu"
        class="c-menu"
        role="dialog"
        aria-labelledby="menu-title"
      >
        <div className="c-menu_inner">
          <span id="menu-title" className="sr-only">
            Menu dialog
          </span>
          <div className="c-menu_head">
            <div className="c-menu_head-row">
              <button
                type="button"
                aria-controls="main-navigation"
                className="c-menu_close c-button-hover"
                onClick={() => setMenuOpen(false)}
              >
                <span className="c-button -default -icon -small -with-icon">
                  <span className="c-button_inner">
                    <span className="c-button_label">Close menu</span>
                    <span className="c-button_icon -default">
                      <span className="c-icon c-button_icon_svg">
                        <svg className="svg-menu-close" aria-hidden="true">
                          <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#menu-close" />
                        </svg>
                      </span>
                    </span>
                    <span className="c-button_icon -hover">
                      <span className="c-icon c-button_icon_svg">
                        <svg className="svg-menu-close" aria-hidden="true">
                          <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#menu-close" />
                        </svg>
                      </span>
                    </span>
                  </span>
                </span>
              </button>

              <button
                className="c-button-split -default -with-icon c-menu_family-toggler"
                type="button"
                aria-controls="family-modal"
                onClick={() => {
                  setMenuOpen(false);
                  setFamilyOpen(true);
                }}
              >
                <span className="c-button-split_label">Our Campuses</span>
                <span className="c-button-split_icon">
                  <span className="c-icon c-button-split_icon_svg">
                    <svg className="svg-chevron-down" aria-hidden="true">
                      <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#chevron-down" />
                    </svg>
                  </span>
                </span>
              </button>
            </div>

            <div className="c-menu_head-row">
              <span className="c-menu_site-name">GES Quality Education</span>
              <div className="c-emblem bg-secondary text-primary -header c-menu_emblem theme-csa-corporation">
                <span className="c-icon c-emblem_icon">
                  <svg className="svg-emblem-csa-corporation" aria-hidden="true">
                    <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#emblem-csa-corporation" />
                  </svg>
                </span>
              </div>
            </div>
          </div>

          <div className="c-menu_main">
            <form
              className="c-menu_search"
              onSubmit={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                setSearchOpen(true);
              }}
            >
              <input
                type="text"
                name="s"
                placeholder="Search GES..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="c-button -navy -icon -with-icon" type="submit">
                <span className="c-button_inner">
                  <span className="c-button_label">Search</span>
                  <span className="c-button_icon -default">
                    <span className="c-icon c-button_icon_svg">
                      <svg className="svg-search" aria-hidden="true">
                        <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#search" />
                      </svg>
                    </span>
                  </span>
                </span>
              </button>
            </form>

            <nav className="c-menu_nav || c-menu-nav">
              <ul className="c-menu-nav_list">
                <li className="c-menu-nav_item">
                  <Link className="c-menu-nav_link" to="/" onClick={() => setMenuOpen(false)}>
                    Home
                  </Link>
                </li>
                <li className="c-menu-nav_item">
                  <details className="c-menu-nav_details" open>
                    <summary className="c-menu-nav_link -expandable">
                      <span>About GES</span>
                    </summary>
                    <ul className="c-menu-nav_list -sub">
                      <li className="c-menu-nav_item -sub">
                        <Link className="c-menu-nav_link -sub" to="/about" onClick={() => setMenuOpen(false)}>
                          About GES
                        </Link>
                      </li>
                      <li className="c-menu-nav_item -sub">
                        <Link className="c-menu-nav_link -sub" to="/vision" onClick={() => setMenuOpen(false)}>
                          Vision, Mission &amp; ELEVATE
                        </Link>
                      </li>
                      <li className="c-menu-nav_item -sub">
                        <Link className="c-menu-nav_link -sub" to="/leadership" onClick={() => setMenuOpen(false)}>
                          Executive Leadership
                        </Link>
                      </li>
                      <li className="c-menu-nav_item -sub">
                        <Link className="c-menu-nav_link -sub" to="/partner" onClick={() => setMenuOpen(false)}>
                          Partner With Us
                        </Link>
                      </li>
                    </ul>
                  </details>
                </li>
                <li className="c-menu-nav_item">
                  <details className="c-menu-nav_details" open>
                    <summary className="c-menu-nav_link -expandable">
                      <span>Schools &amp; Models</span>
                    </summary>
                    <ul className="c-menu-nav_list -sub">
                      <li className="c-menu-nav_item -sub">
                        <Link className="c-menu-nav_link -sub" to="/schools" onClick={() => setMenuOpen(false)}>
                          Our Schools &amp; Campuses
                        </Link>
                      </li>
                      <li className="c-menu-nav_item -sub">
                        <Link className="c-menu-nav_link -sub" to="/operational" onClick={() => setMenuOpen(false)}>
                          Operational Models
                        </Link>
                      </li>
                      <li className="c-menu-nav_item -sub">
                        <Link className="c-menu-nav_link -sub" to="/news" onClick={() => setMenuOpen(false)}>
                          In The News
                        </Link>
                      </li>
                      <li className="c-menu-nav_item -sub">
                        <Link className="c-menu-nav_link -sub" to="/contact" onClick={() => setMenuOpen(false)}>
                          Contact Us
                        </Link>
                      </li>
                    </ul>
                  </details>
                </li>
              </ul>
            </nav>
          </div>

          <div className="c-menu_foot">
            <Link
              className="c-button -default -x-large -center -full -navy c-menu_cta"
              to="/careers"
              onClick={() => setMenuOpen(false)}
            >
              <span className="c-button_inner">
                <span className="c-button_label">Careers @ GES</span>
              </span>
            </Link>
          </div>
        </div>
      </c-modal>

      {/* GES Schools & Models Switcher Modal */}
      <c-modal id="family-modal" data-name="family-modal" class="c-family-modal" role="dialog">
        <div className="c-family-modal_inner theme-light">
          <button
            className="c-button-split -default -with-icon c-family-modal_close"
            type="button"
            onClick={() => setFamilyOpen(false)}
          >
            <span className="c-button-split_label">Close</span>
            <span className="c-button-split_icon">
              <span className="c-icon c-button-split_icon_svg">
                <svg className="svg-chevron-up" aria-hidden="true">
                  <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#chevron-up" />
                </svg>
              </span>
            </span>
          </button>

          <div className="c-family-grid mt-fluid-sm">
            <span className="c-family-grid_title">Discover GES Schools &amp; Models</span>
            <div className="c-family-grid_list">
              {FAMILY_TILES.map((tile) => (
                <div className="c-family-grid_item" key={tile.title}>
                  <article className={`c-family-grid_tile ${tile.theme}`}>
                    <span className="c-family-grid_item-title">{tile.title}</span>
                    <div className={`c-emblem bg-secondary text-primary -small c-family-grid_emblem ${tile.theme}`}>
                      <span className="c-icon c-emblem_icon">
                        <svg className={`svg-${tile.emblem}`} aria-hidden="true">
                          <use href={`/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#${tile.emblem}`} />
                        </svg>
                      </span>
                    </div>
                    {tile.image && (
                      <div className="c-family-grid_item-image">
                        <figure className="c-image -background -lazy-load -cover is-loaded" style={{ '--aspect-ratio': '640/480' }}>
                          <picture className="c-image_inner">
                            <img
                              width="640"
                              height="480"
                              className="c-image_img"
                              alt={tile.title}
                              src={tile.image}
                              style={{ objectPosition: '50% 50%' }}
                            />
                          </picture>
                        </figure>
                      </div>
                    )}
                    <Link className="c-family-grid_item-link" to={tile.href} onClick={() => setFamilyOpen(false)}>
                      <span className="sr-only">{tile.title}</span>
                    </Link>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </c-modal>

      {/* Search Modal */}
      <c-modal id="search-modal" class="c-search-modal" data-name="search">
        <div className="c-search-modal_inner">
          <div className="c-search-modal_main">
            <form
              className="c-search-modal_form"
              onSubmit={(e) => {
                e.preventDefault();
                if (matches.length > 0) {
                  goTo(matches[0].route);
                } else if (trimmed) {
                  goTo(`/news?q=${encodeURIComponent(searchQuery.trim())}`);
                }
              }}
            >
              <input
                className="c-search-modal_input"
                type="text"
                name="s"
                placeholder="Search GES schools, programs, news..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus={searchOpen}
              />
              <button className="c-button -grey -icon -large -with-icon c-search-modal_button" type="submit">
                <span className="c-button_inner">
                  <span className="c-button_label">Search</span>
                  <span className="c-button_icon -default">
                    <span className="c-icon c-button_icon_svg">
                      <svg className="svg-search" aria-hidden="true">
                        <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#search" />
                      </svg>
                    </span>
                  </span>
                </span>
              </button>
            </form>

            {trimmed ? (
              <div style={{ width: '100%', maxHeight: '45vh', overflowY: 'auto' }}>
                {matches.length === 0 ? (
                  <p className="body-sm text-grey-200" style={{ padding: '0.75rem 0' }}>
                    No pages found matching “{searchQuery}”.
                  </p>
                ) : (
                  <ul className="c-search-modal_list" style={{ flexDirection: 'column', gap: '0.5rem' }}>
                    {matches.map((m) => (
                      <li className="c-search-modal_item" key={m.route}>
                        <Link
                          className="c-search-modal_link"
                          to={m.route}
                          onClick={() => setSearchOpen(false)}
                          style={{ justifyContent: 'space-between', width: '100%' }}
                        >
                          <span>{m.title}</span>
                          <span style={{ opacity: 0.55, fontSize: '0.85em', marginLeft: '1rem' }}>{m.route}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <>
                <span className="sr-only">Suggested pages:</span>
                <ul className="c-search-modal_list">
                  {QUICK_SEARCH_SUGGESTIONS.map((s) => (
                    <li className="c-search-modal_item" key={s.route}>
                      <Link className="c-search-modal_link" to={s.route} onClick={() => setSearchOpen(false)}>
                        <span>{s.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <button
            className="c-button -navy -icon -small -with-icon c-search-modal_close"
            type="button"
            onClick={() => setSearchOpen(false)}
          >
            <span className="c-button_inner">
              <span className="c-button_label">Close</span>
              <span className="c-button_icon -default">
                <span className="c-icon c-button_icon_svg">
                  <svg className="svg-menu-close" aria-hidden="true">
                    <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#menu-close" />
                  </svg>
                </span>
              </span>
            </span>
          </button>
        </div>
      </c-modal>
    </header>
  );
}

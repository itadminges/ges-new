import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { GES_SITE, NEWS_ITEMS } from '../data/gesData';

const CATEGORIES = [
  { id: 'all', label: 'All News' },
  { id: 'latest', label: 'Latest' },
  { id: 'popular', label: 'Popular' },
  { id: 'international', label: 'International' },
  { id: 'local', label: 'Local' },
];

export function NewsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const queryParam = (params.get('q') || '').trim().toLowerCase();
  const articleParam = params.get('article') || '';

  const [category, setCategory] = useState('all');

  useEffect(() => {
    document.title = 'Our Impact & In The News | Media Coverage & Updates | GES Oman';
    document.body.className = 'wp-singular page-template-default page wp-theme-csa-common wp-child-theme-csa-corporation';
    document.documentElement.className = 'theme-csa-corporation theme-light has-js is-first-loaded is-ready';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  const activeArticle = articleParam
    ? NEWS_ITEMS.find((n) => n.slug === articleParam)
    : null;

  const filtered = NEWS_ITEMS.filter((item) => {
    const matchesCategory = queryParam || category === 'all' || item.category === category;
    const matchesSearch =
      !queryParam ||
      item.title.toLowerCase().includes(queryParam) ||
      item.author.toLowerCase().includes(queryParam) ||
      item.summary.toLowerCase().includes(queryParam);
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="transition-inner">
      <div className="pt-header-height">
        <div className="pt-fluid-lg theme-dark">
          <div>
            <nav className="c-breadcrumbs" aria-label="Breadcrumb">
              <ol className="c-breadcrumbs_list">
                <li className="c-breadcrumbs_item">
                  <Link to="/" className="c-breadcrumbs_link">
                    <span className="c-breadcrumbs_homepage"></span>
                    <span className="sr-only">Homepage</span>
                  </Link>
                  <span className="c-icon c-breadcrumbs_item_separator">
                    <svg className="svg-chevron-right" aria-hidden="true">
                      <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#chevron-right" />
                    </svg>
                  </span>
                </li>
                <li className="c-breadcrumbs_item" aria-current="page" title="In The News">
                  <span className="c-breadcrumbs_current">In The News</span>
                  <span className="c-icon c-breadcrumbs_item_separator">
                    <svg className="svg-chevron-right" aria-hidden="true">
                      <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#chevron-right" />
                    </svg>
                  </span>
                </li>
              </ol>
            </nav>

            <div className="container pb-fluid-2xl">
              <c-split-title class="c-split-title block heading-lg font-accent text-base-text md:heading-xl">
                <c-svg-underline data-title-wrapper data-scroll class="is-inview">
                  <h1 className="sr-only" id="page-heading">
                    In The News
                  </h1>
                  <div className="c-split-title_title" data-title aria-hidden="true">
                    In The News
                  </div>
                </c-svg-underline>
              </c-split-title>
            </div>

            {!queryParam && (
              <div className="container flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`tab ${category === cat.id ? 'active' : ''}`}
                    style={{ cursor: 'pointer', border: 'none' }}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-navy-200">
        <div className="bg-grey-100 sm:rounded-t-fluid-lg p-0.5">
          {queryParam && (
            <div className="container pt-unit-lg">
              <p className="body-sm text-navy-200">
                Showing results for: <strong>“{params.get('q')}”</strong>{' '}
                <button
                  type="button"
                  onClick={() => navigate('/news')}
                  className="link ml-3"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}
                >
                  Clear search
                </button>
              </p>
            </div>
          )}

          {activeArticle && (
            <div className="container pt-unit-lg">
              <div className="c-card-background -rounded p-8 md:p-10" style={{ backgroundColor: '#ffffff' }}>
                <div className="grid md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-5">
                    <figure className="c-image rounded-fluid-md overflow-hidden -lazy-load -cover is-loaded" style={{ '--aspect-ratio': '16/10' }}>
                      <picture className="c-image_inner">
                        <img
                          src={activeArticle.img}
                          alt={activeArticle.title}
                          className="c-image_img"
                          style={{ width: '100%', height: '260px', objectFit: 'cover' }}
                        />
                      </picture>
                    </figure>
                  </div>
                  <div className="md:col-span-7">
                    <time className="text-gray-400 body-xs block">{activeArticle.date} · {activeArticle.author}</time>
                    <h2 className="heading-lg text-navy-300 mt-2 mb-4">{activeArticle.title}</h2>
                    <p className="body-sm text-navy-200 mb-6" style={{ lineHeight: 1.75 }}>
                      {activeArticle.summary}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={activeArticle.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="c-button -navy -large -with-icon"
                      >
                        <span className="c-button_inner">
                          <span className="c-button_label">Read Original Press Source</span>
                          <span className="c-button_icon -default">
                            <span className="c-icon c-button_icon_svg">
                              <svg className="svg-arrow-external" aria-hidden="true">
                                <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#arrow-external" />
                              </svg>
                            </span>
                          </span>
                        </span>
                      </a>
                      <button
                        type="button"
                        className="c-button -grey -large"
                        onClick={() => navigate('/news')}
                      >
                        <span className="c-button_inner">
                          <span className="c-button_label">All News</span>
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="container py-unit-lg text-center">
              <p className="body-lg text-navy-200">No matching news articles found.</p>
            </div>
          ) : (
            <div className="container py-unit-lg grid gap-gutter md:grid-cols-2">
              {filtered.map((item) => (
                <article key={item.slug}>
                  <div className="c-tile-news is-inview" data-scroll data-scroll-css-progress>
                    <div className="c-tile-news_inner">
                      <div className="c-tile-news_content">
                        <div className="c-tile-news_content_top">
                          <time className="text-gray-400" dateTime={item.date}>
                            {item.date}
                          </time>
                          <p className="c-tile-news_title">{item.title}</p>
                          <span className="body-xs text-navy-100">{item.author}</span>
                        </div>
                        <div>
                          <div className="c-button -navy -icon -with-icon c-tile-news_button">
                            <span className="c-button_inner">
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
                          </div>
                        </div>
                      </div>

                      <div className="c-tile-news_media">
                        <div className="c-tile-news_media_inner">
                          <figure
                            className="c-image -background c-tile-news_image -lazy-load -cover -square is-loaded"
                            style={{ '--aspect-ratio': '350/350' }}
                          >
                            <picture className="c-image_inner">
                              <img
                                width="350"
                                height="350"
                                className="c-image_img"
                                alt={item.title}
                                src={item.img}
                                style={{ objectPosition: '50% 50%', objectFit: 'cover' }}
                              />
                            </picture>
                          </figure>
                        </div>
                      </div>
                    </div>

                    <a
                      className="c-tile-news_link"
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="sr-only">Read article: {item.title}</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Downloads Bar */}
          <div className="container pb-unit-lg">
            <div
              className="c-card-background -rounded p-8 flex flex-wrap items-center justify-between gap-6"
              style={{ backgroundColor: '#ffffff' }}
            >
              <div>
                <h2 className="heading-md text-navy-300 mb-1">Corporate Publications &amp; Awards</h2>
                <p className="body-sm text-navy-200">
                  Official GES Corporate Brochure and Awards Recognition dossier.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={GES_SITE.downloads.brochure}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="c-button -navy -large"
                >
                  <span className="c-button_inner">
                    <span className="c-button_label">GES Corporate Brochure (PDF)</span>
                  </span>
                </a>
                <a
                  href={GES_SITE.downloads.awards}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="c-button -grey -large"
                >
                  <span className="c-button_inner">
                    <span className="c-button_label">Awards &amp; Impact (PDF)</span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

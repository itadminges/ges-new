import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { GES_SITE, NEWS_ITEMS } from '../data/gesData';
import { PageHero } from '../components/PageHero';

const CATEGORIES = [
  { id: 'all', label: 'All' },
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
    <main className="relative transition-inner">
      <PageHero
        breadcrumbs={[{ label: 'In The News' }]}
        title="Quality Assurance"
        emphasis="in Education"
        subtitle="Read the latest updates, international Cognia accreditation milestones, partnership announcements, and press coverage from GES Quality Education."
        backgroundImage="/assets/img/news/banner.png"
      />

      <div className="c-attachment">
        <div className="container my-fluid-2xl">
          {/* Active Article Highlight */}
          {activeArticle && (
            <div
              className="c-card-background -rounded p-8 md:p-10 mb-12"
              style={{ backgroundColor: '#ffffff', boxShadow: '0 14px 40px rgba(15, 23, 42, 0.08)' }}
            >
              <div className="grid md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-5">
                  <img
                    src={activeArticle.img}
                    alt={activeArticle.title}
                    style={{ width: '100%', height: '280px', objectFit: 'cover', borderRadius: '14px' }}
                  />
                </div>
                <div className="md:col-span-7">
                  <span className="label-sm text-navy-100 uppercase">{activeArticle.date} · {activeArticle.author}</span>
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
          )}

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div>
              <h2 className="heading-lg text-navy-300">All The News</h2>
              {queryParam && (
                <p className="body-sm text-navy-200 mt-1">
                  Showing results for: <strong>“{params.get('q')}”</strong>{' '}
                  <button
                    type="button"
                    onClick={() => navigate('/news')}
                    style={{ textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer', marginLeft: '0.5rem' }}
                  >
                    Clear search
                  </button>
                </p>
              )}
            </div>

            {!queryParam && (
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="News categories">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={category === cat.id}
                    onClick={() => setCategory(cat.id)}
                    className={`c-button -small ${category === cat.id ? '-navy' : '-grey'}`}
                  >
                    <span className="c-button_inner">
                      <span className="c-button_label">{cat.label}</span>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* News Cards Grid */}
          {filtered.length === 0 ? (
            <div className="c-card-background -rounded p-10 text-center" style={{ backgroundColor: '#f4f6fb' }}>
              <p className="body-lg text-navy-200">No matching news articles found.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((item) => (
                <article
                  key={item.slug}
                  className="c-card-background -rounded overflow-hidden flex flex-col"
                  style={{ backgroundColor: '#ffffff', boxShadow: '0 10px 30px rgba(15, 23, 42, 0.06)' }}
                >
                  <div style={{ height: '220px', overflow: 'hidden' }}>
                    <img
                      src={item.img}
                      alt={item.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <span className="body-xs text-navy-100 block mb-2">
                        {item.date} · {item.author}
                      </span>
                      <h3 className="heading-xs text-navy-300 mb-3">{item.title}</h3>
                      <p className="body-sm text-navy-200">{item.summary}</p>
                    </div>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="c-button -navy -small -with-icon"
                      >
                        <span className="c-button_inner">
                          <span className="c-button_label">Read Article</span>
                          <span className="c-button_icon -default">
                            <span className="c-icon c-button_icon_svg">
                              <svg className="svg-arrow-external" aria-hidden="true">
                                <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#arrow-external" />
                              </svg>
                            </span>
                          </span>
                        </span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Downloads Callout */}
          <div
            className="c-card-background -rounded p-8 md:p-10 mt-fluid-2xl flex flex-wrap items-center justify-between gap-6"
            style={{ backgroundColor: 'var(--color-navy-50, #f4f6fb)' }}
          >
            <div>
              <h2 className="heading-md text-navy-300 mb-2">Corporate Publications &amp; Awards</h2>
              <p className="body-sm text-navy-200">
                Download the official GES Corporate Brochure and Awards Recognition dossier.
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
    </main>
  );
}

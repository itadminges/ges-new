import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { SCHOOLS_DATA, VIDEO_STORIES } from '../data/gesData';
import { PageHero } from '../components/PageHero';
import { openVideoModal } from '../components/VideoModal';

export function SchoolsPage() {
  const location = useLocation();
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomImg, setZoomImg] = useState(null);

  useEffect(() => {
    document.title = 'Our Schools & Campuses | SIPS & Shomoukh ECE | GES Oman';
    document.body.className = 'wp-singular page-template-default page wp-theme-csa-common wp-child-theme-csa-corporation';
    document.documentElement.className = 'theme-csa-corporation theme-light has-js is-first-loaded is-ready';
    const hash = location.hash.replace('#', '');
    const found = SCHOOLS_DATA.findIndex((s) => s.id === hash);
    if (found !== -1) {
      setActiveIdx(found);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.hash]);

  const current = SCHOOLS_DATA[activeIdx];

  return (
    <main className="relative transition-inner">
      <PageHero
        breadcrumbs={[{ label: 'Our Schools' }]}
        title="Our Schools &"
        emphasis="Campuses"
        subtitle="Discover Al Shomoukh International Private School (SIPS) and Shomoukh Early Childhood Education campuses in Al Qurum and Al Mouj, Muscat, Oman."
        backgroundImage={current.mainImg}
      />

      <div className="c-attachment">
        <div className="container my-fluid-2xl">
          {/* School Selector Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-10" role="tablist" aria-label="GES Schools">
            {SCHOOLS_DATA.map((school, idx) => (
              <button
                key={school.id}
                type="button"
                role="tab"
                aria-selected={activeIdx === idx}
                onClick={() => setActiveIdx(idx)}
                className={`c-button -large ${activeIdx === idx ? '-navy' : '-grey'}`}
              >
                <span className="c-button_inner">
                  <span className="c-button_label">{school.shortTitle}</span>
                </span>
              </button>
            ))}
          </div>

          {/* Active School Showcase Card */}
          <div
            id={current.id}
            className="c-card-background -rounded p-8 md:p-12"
            style={{ backgroundColor: '#ffffff', boxShadow: '0 16px 48px rgba(15, 23, 42, 0.08)' }}
          >
            <div className="grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5">
                <div
                  onClick={() => setZoomImg(current.mainImg)}
                  style={{ position: 'relative', borderRadius: '18px', overflow: 'hidden', cursor: 'pointer' }}
                >
                  <img
                    src={current.mainImg}
                    alt={current.name}
                    style={{ width: '100%', height: '340px', objectFit: 'cover', display: 'block' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '12px',
                      right: '12px',
                      background: 'rgba(15, 23, 42, 0.72)',
                      color: '#fff',
                      padding: '6px 14px',
                      borderRadius: '999px',
                      fontSize: '12px',
                      fontWeight: 600,
                    }}
                  >
                    Click to zoom
                  </span>
                </div>
              </div>

              <div className="md:col-span-7">
                <img
                  src={current.logo}
                  alt={`${current.name} Logo`}
                  style={{ maxHeight: '72px', width: 'auto', objectFit: 'contain', marginBottom: '1rem' }}
                />
                <h2 className="heading-md text-navy-300 mb-2">{current.name}</h2>
                <p className="body-sm text-navy-100 mb-3">{current.location}</p>
                <p className="body-sm mb-4">
                  <strong>Official Website: </strong>
                  <a
                    href={current.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link text-navy-300"
                    style={{ fontWeight: 600 }}
                  >
                    {current.websiteDisplay}
                  </a>
                </p>
                {current.desc.map((p, idx) => (
                  <p className="body-sm text-navy-200 mb-3" key={idx} style={{ lineHeight: 1.75 }}>
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* Campus Photo Gallery */}
            <div className="mt-10 pt-8" style={{ borderTop: '1px solid #e5e7eb' }}>
              <h3 className="heading-sm text-navy-300 mb-6">Campus Photo Gallery</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {current.gallery.map((imgSrc, idx) => (
                  <button
                    key={imgSrc}
                    type="button"
                    onClick={() => setZoomImg(imgSrc)}
                    style={{
                      border: 'none',
                      padding: 0,
                      borderRadius: '12px',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      aspectRatio: '4/3',
                      background: '#f1f5f9',
                    }}
                  >
                    <img
                      src={imgSrc}
                      alt={`${current.name} Campus View ${idx + 1}`}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* All 3 Campuses Overview + Inside GES Video Stories */}
        <div className="theme-dark py-fluid-3xl">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="heading-lg" style={{ color: '#ffffff' }}>
                Inside GES — Student Life &amp; Ceremonies
              </h2>
              <p className="body-sm mt-3" style={{ color: 'rgba(255,255,255,0.78)' }}>
                Watch highlights from graduation ceremonies, national celebrations, art exhibitions, and student stories across our schools.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {VIDEO_STORIES.map((video) => (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => openVideoModal(video)}
                  className="text-left"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.16)',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    padding: 0,
                    color: '#fff',
                  }}
                >
                  <div style={{ position: 'relative', aspectRatio: '16/9' }}>
                    <img
                      src={video.thumb}
                      alt={video.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'rgba(15, 23, 42, 0.35)',
                      }}
                    >
                      <span
                        style={{
                          width: '50px',
                          height: '50px',
                          borderRadius: '999px',
                          background: '#fff',
                          color: '#17181c',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <svg className="svg-play" width="18" height="18" aria-hidden="true">
                          <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#play" />
                        </svg>
                      </span>
                    </div>
                  </div>
                  <div style={{ padding: '1rem 1.25rem' }}>
                    <span className="heading-xs font-sans" style={{ color: '#fff' }}>
                      {video.title}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Zoom */}
      {zoomImg && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomImg(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(0, 0, 0, 0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
        >
          <div onClick={(e) => e.stopPropagation()} style={{ position: 'relative', maxWidth: '960px' }}>
            <button
              type="button"
              onClick={() => setZoomImg(null)}
              aria-label="Close zoomed image"
              style={{
                position: 'absolute',
                top: '-42px',
                right: 0,
                background: 'transparent',
                border: 'none',
                color: '#fff',
                fontSize: '28px',
                cursor: 'pointer',
              }}
            >
              ✕
            </button>
            <img
              src={zoomImg}
              alt="Enlarged Campus View"
              style={{ maxWidth: '100%', maxHeight: '82vh', borderRadius: '12px', display: 'block' }}
            />
          </div>
        </div>
      )}
    </main>
  );
}

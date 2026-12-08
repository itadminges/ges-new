import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ABOUT_COPY,
  CHAIRMAN_MESSAGE,
  ELEVATE_ITEMS,
  LEADERSHIP_TEAM,
  SCHOOLS_DATA,
  VISION_PILLARS,
} from '../data/gesData';
import { PageHero } from '../components/PageHero';

export function AboutPage({ focusSection = 'about' }) {
  const [selectedSchool, setSelectedSchool] = useState(null);

  useEffect(() => {
    const titles = {
      about: 'About GES Quality Education | Leadership, Vision & Campuses',
      vision: 'Vision, Mission & ELEVATE Framework | GES Quality Education',
      leadership: 'Executive Leadership & Management Team | GES Quality Education',
    };
    document.title = titles[focusSection] || titles.about;
    document.body.className = 'wp-singular page-template-default page wp-theme-csa-common wp-child-theme-csa-corporation';
    document.documentElement.className = 'theme-csa-corporation theme-light has-js is-first-loaded is-ready';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [focusSection]);

  return (
    <main className="relative transition-inner">
      <PageHero
        breadcrumbs={
          focusSection === 'about'
            ? [{ label: 'About GES' }]
            : [
                { label: 'About GES', to: '/about' },
                { label: focusSection === 'vision' ? 'Vision & Mission' : 'Executive Leadership' },
              ]
        }
        title={
          focusSection === 'vision'
            ? 'Vision, Mission &'
            : focusSection === 'leadership'
            ? 'Executive'
            : 'Inside'
        }
        emphasis={
          focusSection === 'vision'
            ? 'ELEVATE'
            : focusSection === 'leadership'
            ? 'Leadership'
            : 'Our Community'
        }
        subtitle="A definitive statement of excellence in quality education — nurturing Omani and international students since 2012."
        backgroundImage={focusSection === 'about' ? '/assets/img/project-1.jpg' : undefined}
        variant={focusSection === 'about' ? '-bold' : '-bold'}
      />

      <div className="c-attachment">
        {/* About Company Overview */}
        <div className="c-aside-container" data-layout="aside">
          <div className="c-aside-container_head">
            <h2 className="flex gap-fluid-sm my-fluid-xl c-aside-container_title">
              <span className="heading-sm font-semibold text-balance flex items-center min-h-button">
                {ABOUT_COPY.headline}
              </span>
            </h2>
          </div>
          <div className="c-aside-container_body">
            <div className="my-fluid-xl -text-large">
              <div className="c-wysiwyg">
                {ABOUT_COPY.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
            <div className="my-fluid-xl flex flex-wrap gap-4">
              <Link className="c-button -default -large -with-icon" to="/schools">
                <span className="c-button_inner">
                  <span className="c-button_label">Explore Our Schools</span>
                  <span className="c-button_icon -default">
                    <span className="c-icon c-button_icon_svg">
                      <svg className="svg-arrow-right" aria-hidden="true">
                        <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#arrow-right" />
                      </svg>
                    </span>
                  </span>
                </span>
              </Link>
              <Link className="c-button -grey -large -with-icon" to="/operational">
                <span className="c-button_inner">
                  <span className="c-button_label">Our Operational Models</span>
                  <span className="c-button_icon -default">
                    <span className="c-icon c-button_icon_svg">
                      <svg className="svg-arrow-right" aria-hidden="true">
                        <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#arrow-right" />
                      </svg>
                    </span>
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Sticky Panels: Vision, Mission, Values, Innovation */}
        <div id="vision" data-layout="sticky_panels" className="c-sticky-panels">
          {VISION_PILLARS.map((panel, idx) => (
            <div className="c-sticky-panels_item" style={{ '--index': idx + 1 }} key={panel.title}>
              <div className="c-sticky-panels_inner">
                <div>
                  <h2 className="c-sticky-panels_title">{panel.title}</h2>
                </div>
                <div className="c-sticky-panels_content">
                  <div className="c-wysiwyg -text-large">
                    <p>{panel.content}</p>
                  </div>
                </div>
                <div className="c-sticky-panels_img">
                  <figure
                    className="c-image c-sticky-panels_mask -lazy-load -cover is-loaded"
                    style={{ '--aspect-ratio': '600/446' }}
                  >
                    <picture className="c-image_inner">
                      <img
                        width="600"
                        height="446"
                        className="c-image_img"
                        alt={panel.title}
                        src={panel.image}
                        style={{ objectPosition: '50% 50%', objectFit: 'cover' }}
                      />
                    </picture>
                  </figure>
                </div>
              </div>
              <div className={`c-sticky-panels_background || c-notebook-background ${idx % 2 === 1 ? '-alternate' : ''}`}>
                <div className="c-notebook-background_hole"></div>
                <div className="c-notebook-background_fill"></div>
              </div>
            </div>
          ))}
        </div>

        {/* ELEVATE Framework Breakdown */}
        <div className="container my-fluid-2xl">
          <div className="mb-8 text-center">
            <span className="label-sm uppercase tracking-wider text-navy-100 block mb-2">
              Our Commitment to Education
            </span>
            <h2 className="heading-lg text-navy-300">The ELEVATE Framework</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ELEVATE_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="c-card-background -rounded p-6"
                style={{ backgroundColor: 'var(--color-navy-50, #f4f6fb)' }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    backgroundColor: '#1f265a',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '1.25rem',
                    marginBottom: '1rem',
                  }}
                >
                  {item.letter}
                </div>
                <h3 className="heading-xs text-navy-300 mb-2">{item.title}</h3>
                <p className="body-sm text-navy-200">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Chairman Section */}
        <div className="container my-fluid-3xl">
          <div className="c-standout-portrait -image-left">
            <div className="c-standout-portrait_grid">
              <div className="c-standout-portrait_grid_item -visual">
                <div className="c-standout-portrait_image">
                  <figure
                    className="c-image rounded-fluid-lg overflow-hidden -lazy-load -cover is-loaded"
                    style={{ '--aspect-ratio': '1/1', background: '#f1f5f9' }}
                  >
                    <picture className="c-image_inner">
                      <img
                        width="520"
                        height="520"
                        className="c-image_img"
                        alt={CHAIRMAN_MESSAGE.name}
                        src={CHAIRMAN_MESSAGE.image}
                        style={{ objectPosition: '50% 20%', objectFit: 'cover' }}
                      />
                    </picture>
                  </figure>
                </div>
              </div>
              <div className="c-standout-portrait_grid_item -content">
                <div className="c-standout-portrait_head">
                  <span className="label-sm uppercase tracking-wider text-navy-100 block mb-2">
                    {CHAIRMAN_MESSAGE.eyebrow}
                  </span>
                  <h2 className="c-standout-portrait_title">{CHAIRMAN_MESSAGE.name}</h2>
                  <p className="body-sm text-navy-100 mt-1">{CHAIRMAN_MESSAGE.role}</p>
                </div>
                <div className="c-standout-portrait_content">
                  <div className="c-standout-portrait_content_text body-sm">
                    {CHAIRMAN_MESSAGE.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Management Team Grid */}
        <div id="leadership" className="container mt-fluid-xl mb-fluid-3xl">
          <div className="grid md:grid-cols-2 gap-x-gutter gap-y-fluid-md mb-fluid-lg md:mb-fluid-xl text-balance">
            <h2 className="heading-lg text-navy-300">Our Management Team</h2>
            <p className="body-sm text-navy-200">
              Guided by the visionary leadership of the Al Hashmi family alongside seasoned academic, financial, and operational directors.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-gutter mb-fluid-xl">
            {LEADERSHIP_TEAM.map((member) => (
              <div className="c-tile-thumbnail -layout-column -media-circle" key={member.name}>
                <div className="c-tile-thumbnail_media">
                  <figure
                    className="c-image -cover -background c-tile-thumbnail_image -lazy-load -square is-loaded"
                    style={{ '--aspect-ratio': '1/1' }}
                  >
                    <picture className="c-image_inner">
                      <img
                        width="400"
                        height="400"
                        className="c-image_img"
                        alt={`${member.name} — ${member.role}`}
                        src={member.img}
                        style={{ objectPosition: '50% 20%', objectFit: 'cover' }}
                      />
                    </picture>
                  </figure>
                </div>
                <div className="c-tile-thumbnail_content">
                  <div className="c-tile-thumbnail_text">
                    <h3 className="heading-xs">{member.name}</h3>
                    <p className="c-tile-thumbnail_text_description">{member.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Our Doors Are Always Open / Campuses Preview */}
        <div className="container my-fluid-3xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="label-sm uppercase tracking-wider text-navy-100 block mb-2">Our Doors</span>
            <h2 className="heading-lg text-navy-300 mb-4">{ABOUT_COPY.doorsTitle}</h2>
            <p className="body-sm text-navy-200">{ABOUT_COPY.doorsDescription}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {SCHOOLS_DATA.map((school) => (
              <article
                key={school.id}
                className="c-card-background -rounded overflow-hidden flex flex-col"
                style={{ backgroundColor: '#ffffff', boxShadow: '0 10px 30px rgba(15, 23, 42, 0.08)' }}
              >
                <div style={{ height: '220px', overflow: 'hidden' }}>
                  <img
                    src={school.mainImg}
                    alt={school.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <img
                      src={school.logo}
                      alt={`${school.name} Logo`}
                      style={{ height: '48px', width: 'auto', objectFit: 'contain', marginBottom: '0.75rem' }}
                    />
                    <h3 className="heading-xs text-navy-300 mb-2">{school.name}</h3>
                    <p className="body-xs text-navy-100 mb-3">{school.location}</p>
                    <p className="body-sm text-navy-200">{school.summary}</p>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      className="c-button -navy -small"
                      onClick={() => setSelectedSchool(school)}
                    >
                      <span className="c-button_inner">
                        <span className="c-button_label">Quick View</span>
                      </span>
                    </button>
                    <Link className="c-button -grey -small" to={`/schools#${school.id}`}>
                      <span className="c-button_inner">
                        <span className="c-button_label">Full Gallery</span>
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {selectedSchool && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedSchool(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(15, 23, 42, 0.76)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              maxWidth: '640px',
              width: '100%',
              padding: '2rem',
              position: 'relative',
              maxHeight: '90vh',
              overflowY: 'auto',
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedSchool(null)}
              aria-label="Close"
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: '#f1f5f9',
                border: 'none',
                borderRadius: '999px',
                width: '36px',
                height: '36px',
                cursor: 'pointer',
                fontWeight: 700,
              }}
            >
              ✕
            </button>
            <img
              src={selectedSchool.logo}
              alt={`${selectedSchool.name} Logo`}
              style={{ height: '64px', width: 'auto', objectFit: 'contain', marginBottom: '1rem' }}
            />
            <h3 className="heading-md text-navy-300 mb-2">{selectedSchool.name}</h3>
            <p className="body-xs text-navy-100 mb-4">{selectedSchool.location}</p>
            <img
              src={selectedSchool.mainImg}
              alt={selectedSchool.name}
              style={{
                width: '100%',
                height: '240px',
                objectFit: 'cover',
                borderRadius: '14px',
                marginBottom: '1rem',
              }}
            />
            {selectedSchool.desc.map((p, idx) => (
              <p className="body-sm text-navy-200 mb-3" key={idx} style={{ lineHeight: 1.7 }}>
                {p}
              </p>
            ))}
            <div className="flex flex-wrap gap-3 mt-4">
              <a
                className="c-button -navy -small"
                href={selectedSchool.website}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="c-button_inner">
                  <span className="c-button_label">Visit {selectedSchool.websiteDisplay}</span>
                </span>
              </a>
              <Link
                className="c-button -grey -small"
                to={`/schools#${selectedSchool.id}`}
                onClick={() => setSelectedSchool(null)}
              >
                <span className="c-button_inner">
                  <span className="c-button_label">View Campus Gallery</span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

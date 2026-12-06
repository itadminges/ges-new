import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { OPERATIONAL_MODULES, OPERATIONAL_PILLARS } from '../data/gesData';
import { PageHero } from '../components/PageHero';

export function OperationalPage() {
  useEffect(() => {
    document.title = 'Our Operational Models | Private Schools, PPP & Franchising | GES';
    document.body.className = 'wp-singular page-template-default page wp-theme-csa-common wp-child-theme-csa-corporation';
    document.documentElement.className = 'theme-csa-corporation theme-light has-js is-first-loaded is-ready';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <main className="relative transition-inner">
      <PageHero
        breadcrumbs={[{ label: 'Operational Models' }]}
        title="Our Operational"
        emphasis="Models"
        subtitle="Schools signing a complete management agreement with Global Education Services (GES) gain access to a comprehensive suite of educational products and services tailored for Pre-K/K-12 schools."
        backgroundImage="/assets/img/operational/banner.jpg"
      />

      <div className="c-attachment">
        {/* Complete Management Intro */}
        <div className="c-aside-container" data-layout="aside">
          <div className="c-aside-container_head">
            <h2 className="flex gap-fluid-sm my-fluid-xl c-aside-container_title">
              <span className="heading-sm font-semibold text-balance flex items-center min-h-button">
                Quest for Excellence — Complete Management
              </span>
            </h2>
          </div>
          <div className="c-aside-container_body">
            <div className="my-fluid-xl -text-large">
              <div className="c-wysiwyg">
                <p>
                  Global Education Services Company provides end-to-end school management spanning academic leadership, curriculum deployment, educator recruitment, quality assurance, financial planning, and institutional growth.
                </p>
              </div>
            </div>
            <div className="my-fluid-xl">
              <Link className="c-button -default -large -with-icon" to="/partner">
                <span className="c-button_inner">
                  <span className="c-button_label">Partner With GES</span>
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

        {/* 10 Operational Modules */}
        <div className="container my-fluid-2xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="heading-lg text-navy-300">Comprehensive Educational Services</h2>
            <p className="body-sm text-navy-200 mt-3">
              Ten integrated pillars supporting Pre-K through Grade 12 excellence across every managed institution.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {OPERATIONAL_MODULES.map((mod, idx) => (
              <div
                key={idx}
                className="c-card-background -rounded p-6 flex flex-col items-center text-center"
                style={{ backgroundColor: 'var(--color-navy-50, #f4f6fb)' }}
              >
                <div
                  style={{
                    width: '84px',
                    height: '84px',
                    backgroundImage: `url(${mod.bg})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    backgroundSize: 'contain',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1rem',
                  }}
                >
                  <img
                    src={mod.img}
                    alt={mod.title}
                    width="40"
                    height="40"
                    style={{ width: '40px', height: '40px', objectFit: 'contain' }}
                  />
                </div>
                <h3 className="body-sm text-navy-300" style={{ fontWeight: 600, lineHeight: 1.5 }}>
                  {mod.title}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Core Operational Pillars as Sticky Panels */}
        <div data-layout="sticky_panels" className="c-sticky-panels mt-fluid-2xl">
          {OPERATIONAL_PILLARS.map((pillar, idx) => (
            <div className="c-sticky-panels_item" id={pillar.id} style={{ '--index': idx + 1 }} key={pillar.id}>
              <div className="c-sticky-panels_inner">
                <div>
                  <h2 className="c-sticky-panels_title">{pillar.title}</h2>
                </div>
                <div className="c-sticky-panels_content">
                  <div className="c-wysiwyg -text-large">
                    <p>{pillar.desc}</p>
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
                        alt={pillar.title}
                        src={pillar.img}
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
      </div>
    </main>
  );
}

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ACCREDITATION_PARTNERS, GES_SITE } from '../data/gesData';
import { PageHero } from '../components/PageHero';

export function PartnerPage() {
  useEffect(() => {
    document.title = 'Partner With Us | Educational Investment & Partnerships | GES Oman';
    document.body.className = 'wp-singular page-template-default page wp-theme-csa-common wp-child-theme-csa-corporation';
    document.documentElement.className = 'theme-csa-corporation theme-light has-js is-first-loaded is-ready';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <main className="relative transition-inner">
      <PageHero
        breadcrumbs={[{ label: 'Partner With Us' }]}
        title="Partner"
        emphasis="With Us"
        subtitle="Discover educational investment, complete management, licensing, public-private partnerships, and franchising opportunities with GES."
        backgroundImage="/assets/img/partners/partner-bg.jpg"
        cta={{ label: 'Get in Touch', href: '/contact' }}
      />

      <div className="c-attachment">
        <div className="c-aside-container" data-layout="aside">
          <div className="c-aside-container_head">
            <h2 className="flex gap-fluid-sm my-fluid-xl c-aside-container_title">
              <span className="heading-sm font-semibold text-balance flex items-center min-h-button">
                Be A Partner
              </span>
            </h2>
          </div>
          <div className="c-aside-container_body">
            <div className="my-fluid-xl -text-large">
              <div className="c-wysiwyg">
                <p>
                  GES is an educational management organization that manages schools and learning centers in both the private and public sectors. We offer a number of management options including complete management, license agreements, public-private partnerships, and franchise.
                </p>
                <p>
                  GES aims to expand and establish a network of schools, nurseries, and training institutes both in Oman and internationally. Schools signing a complete management agreement with GES benefit from a wide range of educational products and services designed for Pre-K/K-12 schools.
                </p>
                <p>
                  If you are interested in bringing a GES operational model to your area, please contact us at{' '}
                  <a href={GES_SITE.contact.emailHref} style={{ fontWeight: 700, textDecoration: 'underline' }}>
                    {GES_SITE.contact.email}
                  </a>
                  .
                </p>
              </div>
            </div>
            <div className="my-fluid-xl flex flex-wrap gap-4">
              <Link className="c-button -default -large -with-icon" to="/operational">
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
              <Link className="c-button -grey -large -with-icon" to="/contact">
                <span className="c-button_inner">
                  <span className="c-button_label">Find Support</span>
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

        {/* Our Brands */}
        <div className="container my-fluid-2xl text-center">
          <h2 className="heading-lg text-navy-300 mb-8">Our Brands &amp; Institutions</h2>
          <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <a
              href="http://www.alshomoukh.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="c-card-background -rounded p-8 flex flex-col items-center gap-4"
              style={{ backgroundColor: '#ffffff', boxShadow: '0 8px 28px rgba(15,23,42,0.06)' }}
            >
              <img
                src="/assets/img/about/sis-logo.jpg"
                alt="Al Shomoukh International Private School Logo"
                style={{ height: '84px', width: 'auto', objectFit: 'contain' }}
              />
              <span className="heading-xs text-navy-300">Al Shomoukh International Private School</span>
            </a>
            <a
              href="http://www.alshomoukhnursery.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="c-card-background -rounded p-8 flex flex-col items-center gap-4"
              style={{ backgroundColor: '#ffffff', boxShadow: '0 8px 28px rgba(15,23,42,0.06)' }}
            >
              <img
                src="/assets/img/about/sis-nur-logo.jpg"
                alt="Shomoukh Early Childhood Education Center Logo"
                style={{ height: '84px', width: 'auto', objectFit: 'contain' }}
              />
              <span className="heading-xs text-navy-300">Shomoukh Early Childhood Education</span>
            </a>
          </div>
        </div>

        {/* Accreditations & Regulatory Bodies */}
        <div className="container my-fluid-2xl text-center">
          <h2 className="heading-lg text-navy-300 mb-8">Accreditation &amp; Regulatory Partners</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 items-center">
            {ACCREDITATION_PARTNERS.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                title={p.name}
                className="c-card-background -rounded p-6 flex flex-col items-center gap-3"
                style={{ backgroundColor: '#ffffff', boxShadow: '0 6px 20px rgba(15,23,42,0.05)' }}
              >
                <img
                  src={p.img}
                  alt={p.name}
                  style={{ height: '64px', maxWidth: '120px', objectFit: 'contain' }}
                />
                <span className="body-xs text-navy-200">{p.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Support Banner */}
        <div
          className="container my-fluid-2xl c-card-background -rounded p-10 text-center"
          style={{ backgroundColor: 'var(--color-navy-50, #f4f6fb)' }}
        >
          <h2 className="heading-md text-navy-300 mb-4">Our Support</h2>
          <p className="body-sm text-navy-200 max-w-3xl mx-auto mb-6" style={{ lineHeight: 1.75 }}>
            GES has the experience needed in different markets to develop and operate educational institutions. Our experienced and trained team is always available for training and support as well as liaison with our international links to make sure that the highest standards are maintained.
          </p>
          <Link className="c-button -navy -large -with-icon" to="/contact">
            <span className="c-button_inner">
              <span className="c-button_label">Contact Partnership Team</span>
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
    </main>
  );
}

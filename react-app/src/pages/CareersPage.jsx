import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CAREER_STEPS } from '../data/gesData';
import { PageHero } from '../components/PageHero';

export function CareersPage() {
  useEffect(() => {
    document.title = 'Careers at GES Network | Teaching & Academic Leadership | Oman';
    document.body.className = 'wp-singular page-template-default page wp-theme-csa-common wp-child-theme-csa-corporation';
    document.documentElement.className = 'theme-csa-corporation theme-light has-js is-first-loaded is-ready';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <main className="relative transition-inner">
      <PageHero
        breadcrumbs={[{ label: 'Careers' }]}
        title="Build Your Career"
        emphasis="@ GES Network"
        subtitle="Join an internationally accredited education management organization shaping the future of learning in the Sultanate of Oman."
        backgroundImage="/assets/img/about/s3.jpg"
        cta={{ label: 'Apply Online', href: 'https://careers.ges.om', external: true }}
      />

      <div className="c-attachment">
        <div className="c-aside-container" data-layout="aside">
          <div className="c-aside-container_head">
            <h2 className="flex gap-fluid-sm my-fluid-xl c-aside-container_title">
              <span className="heading-sm font-semibold text-balance flex items-center min-h-button">
                Why Work With GES
              </span>
            </h2>
          </div>
          <div className="c-aside-container_body">
            <div className="my-fluid-xl -text-large">
              <div className="c-wysiwyg">
                <p>
                  GES is an internationally accredited education management organization, ensuring compliance with global best practices in quality assurance and continuous advancement. We manage schools offering complete management, licensing agreements, public-private partnerships, and charter school agreements.
                </p>
                <p>
                  A high-caliber academic and administrative team is key to our success. GES recruits top professionals globally and provides continuous professional development to maintain the highest standards. A structured appraisal system ensures accountability, mentoring, and performance-based career growth.
                </p>
                <p>
                  Through strategic leadership and internationally recognized best practices, GES empowers institutions to deliver world-class education and shape the future of learning.
                </p>
              </div>
            </div>
            <div className="my-fluid-xl flex flex-wrap gap-4">
              <a
                className="c-button -default -large -with-icon"
                href="https://careers.ges.om"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="c-button_inner">
                  <span className="c-button_label">Apply Online at careers.ges.om</span>
                  <span className="c-button_icon -default">
                    <span className="c-icon c-button_icon_svg">
                      <svg className="svg-arrow-external" aria-hidden="true">
                        <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#arrow-external" />
                      </svg>
                    </span>
                  </span>
                </span>
              </a>
              <Link className="c-button -grey -large -with-icon" to="/contact">
                <span className="c-button_inner">
                  <span className="c-button_label">Contact HR</span>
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

        {/* What to Expect 6-Step Recruitment Timeline */}
        <div className="container my-fluid-2xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="label-sm uppercase tracking-wider text-navy-100 block mb-2">
              Recruitment Process
            </span>
            <h2 className="heading-lg text-navy-300">What to Expect</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAREER_STEPS.map((step) => (
              <div
                key={step.num}
                className="c-card-background -rounded p-6 flex flex-col items-center text-center gap-4"
                style={{ backgroundColor: 'var(--color-navy-50, #f4f6fb)' }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '4px 12px',
                    borderRadius: '999px',
                    backgroundColor: '#1f265a',
                    color: '#ffffff',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                  }}
                >
                  Step {step.num}
                </span>
                <img
                  src={step.img}
                  alt={`Step ${step.num}: ${step.title}`}
                  width="110"
                  height="110"
                  style={{ width: '110px', height: '110px', objectFit: 'contain' }}
                />
                <h3 className="heading-xs text-navy-300">{step.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

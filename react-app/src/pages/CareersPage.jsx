import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CAREER_STEPS } from '../data/gesData';
import { PageHero } from '../components/PageHero';

const APPLY_URL = 'https://careers.ges.om';

const WHY_POINTS = [
  {
    title: 'Internationally accredited',
    text: 'GES follows global best practices in quality assurance and continuous improvement across every school it manages.',
  },
  {
    title: 'Continuous professional development',
    text: 'We recruit top professionals worldwide and keep investing in their growth with ongoing training.',
  },
  {
    title: 'Clear career growth',
    text: 'A structured appraisal system provides accountability, mentoring and performance-based progression.',
  },
];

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
        cta={{ label: 'Apply Online', href: APPLY_URL, external: true }}
      />

      <div className="c-attachment">
        {/* Why work with GES */}
        <section className="ges-section container" aria-labelledby="careers-why">
          <div className="ges-split">
            <div>
              <p className="ges-section_eyebrow">Why work with us</p>
              <h2 id="careers-why" className="ges-section_title">
                A team that shapes the future of learning
              </h2>
              <div className="ges-prose">
                <p>
                  GES is an internationally accredited education management organization. We manage schools through
                  complete management, licensing agreements, public-private partnerships and charter school agreements.
                </p>
                <p>
                  A high-calibre academic and administrative team is key to our success. Through strategic leadership
                  and internationally recognized best practices, GES empowers institutions to deliver world-class
                  education.
                </p>
              </div>
              <div className="ges-actions">
                <a className="ges-btn -dark" href={APPLY_URL} target="_blank" rel="noopener noreferrer">
                  Apply online <span aria-hidden="true">↗</span>
                </a>
                <Link className="ges-btn -outline" to="/contact">
                  Contact HR
                </Link>
              </div>
            </div>
            <ul className="ges-points">
              {WHY_POINTS.map((p) => (
                <li key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Hiring process */}
        <section className="ges-section container" aria-labelledby="careers-steps">
          <div className="ges-section_head">
            <div>
              <p className="ges-section_eyebrow">Recruitment process</p>
              <h2 id="careers-steps" className="ges-section_title">
                What to expect
              </h2>
            </div>
          </div>
          <ol className="ges-steps">
            {CAREER_STEPS.map((step) => (
              <li key={step.num}>
                <span className="ges-steps_num">{step.num}</span>
                <img src={step.img} alt="" aria-hidden="true" loading="lazy" />
                <h3>{step.title}</h3>
              </li>
            ))}
          </ol>
        </section>

        {/* Apply CTA */}
        <section className="ges-section container" aria-labelledby="careers-cta">
          <div className="ges-cta">
            <img className="ges-cta_bg" src="/assets/img/about/s5.jpg" alt="" loading="lazy" />
            <div className="ges-cta_inner">
              <h2 id="careers-cta" className="ges-cta_title">
                Ready to <em>join us?</em>
              </h2>
              <p className="ges-cta_text">
                Browse open teaching and administrative positions and submit your application online.
              </p>
              <div className="ges-cta_actions">
                <a className="ges-btn -light" href={APPLY_URL} target="_blank" rel="noopener noreferrer">
                  Apply at careers.ges.om <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

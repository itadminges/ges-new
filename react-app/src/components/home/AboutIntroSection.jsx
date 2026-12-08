import { Link } from 'react-router-dom';
import { ABOUT_COPY, GES_SITE } from '../../data/gesData';

const SPRITE = '/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg';

function ArrowLink({ to, href, label, variant = '-default' }) {
  const inner = (
    <span className="c-button_inner">
      <span className="c-button_label">{label}</span>
      {['-default', '-hover'].map((state) => (
        <span key={state} className={`c-button_icon ${state}`}>
          <span className="c-icon c-button_icon_svg">
            <svg className="svg-arrow-right" aria-hidden="true">
              <use href={`${SPRITE}#arrow-right`} />
            </svg>
          </span>
        </span>
      ))}
    </span>
  );
  const className = `c-button ${variant} -with-icon`;
  return href ? (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link className={className} to={to}>
      {inner}
    </Link>
  );
}

export function AboutIntroSection() {
  return (
    <section className="ges-section container" aria-labelledby="home-about-title">
      <div className="grid gap-gutter md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="ges-section_eyebrow">About us</p>
          <h2 id="home-about-title" className="ges-section_title">
            {ABOUT_COPY.headline}
          </h2>
        </div>
        <div className="md:col-span-7 body-lg text-navy-200" style={{ lineHeight: 1.75 }}>
          <p>{ABOUT_COPY.introShort}</p>
          <p className="mt-4">{ABOUT_COPY.introFamily}</p>
          <div className="flex flex-wrap gap-3 mt-8">
            <ArrowLink to="/about" label="Read More" />
            <ArrowLink href={GES_SITE.downloads.awards} label="Awards & Impact (PDF)" variant="-grey" />
          </div>
        </div>
      </div>
    </section>
  );
}

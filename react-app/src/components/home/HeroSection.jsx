import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { GES_SITE, HERO_SLIDES } from '../../data/gesData';

const SPRITE = '/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg';
const AUTOPLAY_MS = 6000;


function ArrowButton({ to, label, variant = '-default' }) {
  return (
    <Link className={`c-button ${variant} -with-icon`} to={to}>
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
    </Link>
  );
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

export function HeroSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const timer = useRef(null);
  const count = HERO_SLIDES.length;

  const go = useCallback((i) => setActive((i + count) % count), [count]);

  useEffect(() => {
    if (paused || reducedMotion || count < 2) return undefined;
    timer.current = setTimeout(() => go(active + 1), AUTOPLAY_MS);
    return () => clearTimeout(timer.current);
  }, [active, paused, reducedMotion, count, go]);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') go(active + 1);
    if (e.key === 'ArrowLeft') go(active - 1);
  };

  const slide = HERO_SLIDES[active];

  return (
    <div className="c-hero-home -background is-inview ges-hero" data-scroll data-scroll-css-progress>
      <div className="c-hero-home_body ges-hero_body">
        <div className="c-hero-home_background">
          <div className="c-hero-home_background_inner" data-scroll data-scroll-speed="-0.1">
            <div className="c-hero-home_background_image_anim">
              <figure
                className="c-image -background -overlay c-hero-home_background_image -cover is-loaded"
                style={{ '--aspect-ratio': '3937/2695' }}
              >
                <picture className="c-image_inner">
                  <img
                    width="3937"
                    height="2695"
                    className="c-image_img"
                    alt=""
                    src="/assets/img/project-1.jpg"
                    fetchpriority="high"
                    style={{ objectPosition: '50% 50%' }}
                  />
                </picture>
              </figure>
            </div>
          </div>
        </div>
        <div className="ges-hero_scrim" aria-hidden="true" />

        <div className="ges-hero_grid">
          <div className="ges-hero_intro">
            <h1 className="sr-only" id="page-heading">
              GES Quality Education – Leading private education group in Oman
            </h1>
            <p className="ges-hero_eyebrow">
              <span className="ges-hero_dot" aria-hidden="true" />
              Since {GES_SITE.founded} · {GES_SITE.address.city}, Oman
            </p>
            <p className="ges-hero_lead">{GES_SITE.heroSubheadline}</p>
            <div className="ges-hero_actions">
              <ArrowButton to="/schools" label="Discover our schools" />
              <ArrowButton to="/partner" label="Partner with us" variant="-outline" />
            </div>
          </div>

          <section
            className="ges-hero_showcase"
            aria-roledescription="carousel"
            aria-label="Inside GES"
            tabIndex={0}
            onKeyDown={onKeyDown}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div className="ges-hero_stage">
              {HERO_SLIDES.map((s, i) => (
                <img
                  key={s.id}
                  src={s.image}
                  alt={i === active ? s.alt : ''}
                  aria-hidden={i !== active}
                  className={`ges-hero_figure${i === active ? ' is-active' : ''}`}
                  loading={i === 0 ? 'eager' : 'lazy'}
                />
              ))}
            </div>
            <div className="ges-hero_caption" aria-live="polite">
              <div key={slide.id} className="ges-hero_caption_text">
                <span className="ges-hero_caption_eyebrow">{slide.eyebrow}</span>
                <span className="ges-hero_caption_title">{slide.title}</span>
              </div>
              <Link className="ges-hero_caption_link" to={slide.ctaHref}>
                {slide.ctaLabel}
                <svg aria-hidden="true">
                  <use href={`${SPRITE}#arrow-right`} />
                </svg>
              </Link>
            </div>
            <div className="ges-hero_dots" role="tablist" aria-label="Choose slide">
              {HERO_SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`${s.eyebrow} ${s.title}`}
                  className={`ges-hero_dot_btn${i === active ? ' is-active' : ''}${paused || reducedMotion ? ' is-paused' : ''}`}
                  style={{ '--ges-hero-autoplay': `${AUTOPLAY_MS}ms` }}
                  onClick={() => go(i)}
                >
                  <span />
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>

    </div>
  );
}

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HERO_SLIDES } from '../../data/gesData';

export function HeroSection() {
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = HERO_SLIDES[slideIdx];

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="c-hero-home -background is-inview" data-scroll data-scroll-css-progress>
      <div className="c-hero-home_head">
        <c-split-title class="c-split-title -diagonal c-hero-home_head_title">
          <c-svg-underline data-title-wrapper data-scroll class="is-inview">
            <h1 className="sr-only" id="page-heading">
              Quality Education — Building the Future of Learning in Oman
            </h1>
            <div className="c-split-title_title" data-title aria-hidden="true">
              {slide.eyebrow}
              <br />
              <em>{slide.title}</em>
            </div>
          </c-svg-underline>
        </c-split-title>

        <div
          className="container flex flex-wrap items-center justify-between gap-4 mt-6"
          style={{ position: 'relative', zIndex: 4 }}
        >
          <p
            className="body-sm"
            style={{
              maxWidth: '560px',
              color: 'rgba(255, 255, 255, 0.92)',
              textShadow: '0 2px 12px rgba(0, 0, 0, 0.45)',
            }}
          >
            Global Education Services Company (GES) — Oman’s premier private education group delivering world-class K-12 schools, preschools, and early learning centers since 2012.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link className="c-button -large -default -with-icon" to={slide.ctaHref}>
              <span className="c-button_inner">
                <span className="c-button_label">{slide.ctaLabel}</span>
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
            </Link>

            <div className="flex items-center gap-2" role="group" aria-label="Hero slides">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`Slide ${idx + 1}: ${s.eyebrow} ${s.title}`}
                  style={{
                    width: idx === slideIdx ? '28px' : '10px',
                    height: '10px',
                    borderRadius: '999px',
                    border: 'none',
                    cursor: 'pointer',
                    backgroundColor: idx === slideIdx ? '#ffffff' : 'rgba(255,255,255,0.45)',
                    transition: 'all 0.25s ease',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="c-hero-home_body">
        <div className="c-hero-home_background">
          <div className="c-hero-home_background_inner" data-scroll data-scroll-speed="-0.1">
            <div className="c-hero-home_background_image_anim">
              <figure
                className="c-image -background -overlay c-hero-home_background_image -lazy-load -cover is-loaded"
                style={{ '--aspect-ratio': '2560/1707' }}
              >
                <picture className="c-image_inner">
                  <img
                    width="1920"
                    height="1280"
                    className="c-image_img"
                    alt={slide.alt}
                    src="/assets/img/project-1.jpg"
                    style={{ objectPosition: '50% 45%', objectFit: 'cover' }}
                  />
                </picture>
              </figure>
            </div>
          </div>
        </div>
        <div className="c-hero-home_body_grid">
          <div className="c-hero-home_body_attachment"></div>
          <div className="c-hero-home_body_note">
            <div
              style={{
                background: 'rgba(17, 24, 39, 0.72)',
                backdropFilter: 'blur(10px)',
                borderRadius: '20px',
                padding: '1rem',
                border: '1px solid rgba(255,255,255,0.16)',
              }}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                style={{
                  width: '100%',
                  height: '200px',
                  objectFit: 'contain',
                  display: 'block',
                  borderRadius: '12px',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

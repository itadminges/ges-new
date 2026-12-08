import { Link } from 'react-router-dom';

export function PageHero({
  breadcrumbs = [],
  title,
  emphasis,
  subtitle,
  backgroundImage,
  bannerSvg,
  cta,
  variant = '-bold',
}) {
  return (
    <div
      className={`c-hero-default ${backgroundImage ? '-background' : ''} ${variant} is-inview`}
      data-scroll
      data-scroll-css-progress
    >
      <div className="c-hero-default_head">
        <div className="c-hero-default_head_inner">
          <nav className="c-breadcrumbs" aria-label="Breadcrumb">
            <ol className="c-breadcrumbs_list">
              <li className="c-breadcrumbs_item">
                <Link to="/" className="c-breadcrumbs_link">
                  <span className="c-breadcrumbs_homepage"></span>
                  <span className="sr-only">Homepage</span>
                </Link>
                <span className="c-icon c-breadcrumbs_item_separator">
                  <svg className="svg-chevron-right" aria-hidden="true">
                    <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#chevron-right" />
                  </svg>
                </span>
              </li>
              {breadcrumbs.map((bc, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <li
                    key={bc.label}
                    className="c-breadcrumbs_item"
                    aria-current={isLast ? 'page' : undefined}
                    title={bc.label}
                  >
                    {isLast || !bc.to ? (
                      <span className="c-breadcrumbs_current">{bc.label}</span>
                    ) : (
                      <Link to={bc.to} className="c-breadcrumbs_link">
                        {bc.label}
                      </Link>
                    )}
                    <span className="c-icon c-breadcrumbs_item_separator">
                      <svg className="svg-chevron-right" aria-hidden="true">
                        <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#chevron-right" />
                      </svg>
                    </span>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="c-hero-default_head_grid">
            <c-split-title class="c-split-title c-hero-default_head_title">
              <c-svg-underline data-title-wrapper data-scroll class="is-inview">
                <h1 className="sr-only" id="page-heading">
                  {title} {emphasis || ''}
                </h1>
                <div className="c-split-title_title" data-title aria-hidden="true">
                  {title}
                  {emphasis && (
                    <>
                      {' '}
                      <em>{emphasis}</em>
                    </>
                  )}
                </div>
              </c-svg-underline>
            </c-split-title>

            {(subtitle || cta || bannerSvg) && (
              <div className="c-hero-default_head_content c-wysiwyg -text-small flex flex-col gap-4">
                {subtitle && <p>{subtitle}</p>}
                {cta && (
                  <div>
                    {cta.external ? (
                      <a
                        className="c-button -default -large -with-icon"
                        href={cta.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="c-button_inner">
                          <span className="c-button_label">{cta.label}</span>
                          <span className="c-button_icon -default">
                            <span className="c-icon c-button_icon_svg">
                              <svg className="svg-arrow-external" aria-hidden="true">
                                <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#arrow-external" />
                              </svg>
                            </span>
                          </span>
                        </span>
                      </a>
                    ) : (
                      <Link className="c-button -default -large -with-icon" to={cta.href}>
                        <span className="c-button_inner">
                          <span className="c-button_label">{cta.label}</span>
                          <span className="c-button_icon -default">
                            <span className="c-icon c-button_icon_svg">
                              <svg className="svg-arrow-right" aria-hidden="true">
                                <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#arrow-right" />
                              </svg>
                            </span>
                          </span>
                        </span>
                      </Link>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {backgroundImage && (
        <div className="c-hero-default_body">
          <div className="c-hero-default_background">
            <div className="c-hero-default_background_inner" data-scroll data-scroll-speed="-0.1">
              <figure
                className="c-image -background -overlay c-hero-default_background_image -lazy-load -cover is-loaded"
                style={{ '--aspect-ratio': '16/9' }}
              >
                <picture className="c-image_inner">
                  <img
                    width="1920"
                    height="1080"
                    className="c-image_img"
                    alt={title}
                    src={backgroundImage}
                    style={{ objectPosition: '50% 45%', objectFit: 'cover' }}
                  />
                </picture>
              </figure>
            </div>
          </div>
          <div className="c-hero-default_body_grid">
            <div className="c-hero-default_body_attachment"></div>
            <div className="c-hero-default_body_note"></div>
          </div>
        </div>
      )}
    </div>
  );
}

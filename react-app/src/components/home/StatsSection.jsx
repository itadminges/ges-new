import { Link } from 'react-router-dom';
import { ABOUT_COPY, GES_STATS } from '../../data/gesData';

export function StatsSection() {
  return (
    <div data-layout="standout-statistic" className="c-standout-statistic">
      <div className="c-standout-diagonal">
        <div className="flex flex-col gap-fluid-2xl">
          <div className="grid gap-gutter md:grid-cols-12 gap-y-fluid-lg relative">
            <div className="md:col-start-2 xl:col-start-3 md:col-end-12">
              <div className="c-standout-diagonal_title_wrapper -circle">
                <div className="c-standout-diagonal_circle">
                  <div
                    className="c-standout-diagonal_circle_inner is-inview"
                    data-scroll
                    data-scroll-css-progress
                    style={{ '--progress': '1' }}
                  >
                    <svg
                      className="c-standout-diagonal_circle_svg max-sm:hidden"
                      viewBox="0 0 1128 552"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        className="c-standout-diagonal_circle_svg_path"
                        d="M501.453 2.53784C392.882 8.23218 186.101 56.287 50.6536 218.926C-63.8698 356.441 140.999 489 390.999 489C640.999 489 794.999 455.127 1030.5 305.727C1105.94 257.868 1236.93 95.6496 940.522 45.3017C570.008 -17.6332 262.999 141.727 165.499 218.927C85.2384 282.477 -44.211 465.854 18.7868 549.961"
                      />
                    </svg>
                    <svg
                      className="c-standout-diagonal_circle_svg sm:hidden"
                      viewBox="0 0 663 223"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        className="c-standout-diagonal_circle_svg_path"
                        d="M312.402 2.13767C250.069 0.45824 129.481 13.4609 43.8985 79.0866C-28.4633 134.574 81.9511 200.139 224.822 209.715C367.692 219.291 457.404 210.441 599.499 154.412C645.017 136.464 728.034 70.8512 561.172 37.5756C352.594 -4.01892 169.131 53.6072 109.531 83.4858C60.468 108.081 -22.7295 182.966 9.04408 222"
                        stroke="#8D919F"
                        strokeWidth="3"
                      />
                    </svg>
                  </div>
                </div>

                <c-split-title class="c-split-title -diagonal c-standout-diagonal_title">
                  <c-svg-underline data-title-wrapper data-scroll class="is-inview">
                    <h2 className="sr-only">GES Excellence</h2>
                    <div className="c-split-title_title" data-title aria-hidden="true">
                      GES
                      <br /> Excellence
                    </div>
                  </c-svg-underline>
                </c-split-title>
              </div>
            </div>
          </div>
          <div className="grid gap-gutter grid-cols-2 sm:grid-cols-12 gap-y-fluid-lg">
            <div className="col-span-2 sm:col-start-2 sm:col-end-12 lg:col-start-3 lg:col-end-11 flex flex-col gap-fluid-sm">
              <p className="body-lg text-navy-300 text-center" style={{ lineHeight: 1.7 }}>
                {ABOUT_COPY.introShort}
              </p>
              <p className="body-sm text-navy-200 text-center" style={{ lineHeight: 1.7 }}>
                {ABOUT_COPY.introFamily}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        className="c-standout-statistic_inner has-sticky-active is-inview"
        style={{ '--items-count': GES_STATS.length, '--progress': '1' }}
        data-scroll
        data-scroll-css-progress
        data-scroll-ignore-fold
      >
        <div className="c-standout-statistic_sticky">
          <div className="c-standout-statistic_container">
            <div className="c-standout-statistic_grid">
              {GES_STATS.map((stat, idx) => (
                <div className="c-standout-statistic_item" key={idx}>
                  <div className="c-standout-statistic_card">
                    <img
                      src={stat.icon}
                      alt={stat.alt}
                      width="56"
                      height="56"
                      style={{ width: '56px', height: '56px', objectFit: 'contain', marginBottom: '0.75rem' }}
                    />
                    <div className="c-standout-statistic_label">{stat.label}</div>
                    <div className="c-standout-statistic_description">{stat.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="c-standout-statistic_buttons">
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                className="c-button -large -default theme-collegial:button-navy-accent -with-icon"
                to="/about"
              >
                <span className="c-button_inner">
                  <span className="c-button_label">Read More About GES</span>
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
              <Link className="c-button -large -grey -with-icon" to="/partner">
                <span className="c-button_inner">
                  <span className="c-button_label">Partner With Us</span>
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';

export function CareersSection() {
  return (
    <div data-layout="standout-triptych" className="c-standout-triptych">
      <div className="c-standout-triptych_img -first">
        <figure
          className="c-image c-standout-triptych_img_mask -lazy-load -cover is-loaded"
          style={{ '--aspect-ratio': '436/480' }}
        >
          <picture className="c-image_inner">
            <img
              width="436"
              height="480"
              className="c-image_img"
              alt="Al Shomoukh International Private School"
              src="/assets/img/about/s3.jpg"
              style={{ objectPosition: '50% 50%' }}
            />
          </picture>
        </figure>
      </div>

      <div className="c-standout-triptych_img -second">
        <figure
          className="c-image c-standout-triptych_img_mask -lazy-load -cover is-loaded"
          style={{ '--aspect-ratio': '430/890' }}
        >
          <picture className="c-image_inner">
            <img
              width="430"
              height="890"
              className="c-image_img"
              alt="Shomoukh Early Childhood Education Al Qurum"
              src="/assets/img/about/c2.jpg"
              style={{ objectPosition: '50% 50%' }}
            />
          </picture>
        </figure>
      </div>

      <div className="c-standout-triptych_img -third">
        <figure
          className="c-image c-standout-triptych_img_mask -lazy-load -cover is-loaded"
          style={{ '--aspect-ratio': '576/310' }}
        >
          <picture className="c-image_inner">
            <img
              width="576"
              height="310"
              className="c-image_img"
              alt="Shomoukh Early Childhood Education Al Mouj"
              src="/assets/img/about/m2.jpg"
              style={{ objectPosition: '50% 50%' }}
            />
          </picture>
        </figure>
      </div>

      <div className="container grid gap-gutter md:grid-cols-12">
        <div className="c-standout-triptych_container md:col-start-4 md:col-end-10">
          <div className="c-standout-triptych_inner" data-scroll data-scroll-speed="0.1">
            <c-svg-underline data-scroll class="is-inview">
              <h2 className="c-standout-triptych_title">
                Come reinvent education <em>with us</em>
              </h2>
            </c-svg-underline>
            <div className="c-standout-triptych_buttons">
              <Link className="c-button -large -default theme-collegial:button-navy-accent -with-icon" to="/careers">
                <span className="c-button_inner">
                  <span className="c-button_label">Work at GES</span>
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

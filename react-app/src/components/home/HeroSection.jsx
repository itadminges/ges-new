export function HeroSection() {
  return (
    <div className="c-hero-home -background is-inview" data-scroll data-scroll-css-progress>
      <div className="c-hero-home_head">
        <c-split-title class="c-split-title -diagonal c-hero-home_head_title">
          <c-svg-underline data-title-wrapper data-scroll class="is-inview">
            <h1 className="sr-only" id="page-heading">
              Building together the school of tomorrow
            </h1>
            <div className="c-split-title_title" data-title aria-hidden="true">
              Quest for
              <br />
              <em>Quality Education</em>
            </div>
          </c-svg-underline>
        </c-split-title>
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
                    width="2560"
                    height="1707"
                    className="c-image_img"
                    alt="Global Education Services (GES) Quality Education Campus"
                    src="/assets/img/project-1.jpg"
                    style={{ objectPosition: '50% 50%' }}
                  />
                </picture>
              </figure>
            </div>
          </div>
        </div>
        <div className="c-hero-home_body_grid">
          <div className="c-hero-home_body_attachment"></div>
          <div className="c-hero-home_body_note"></div>
        </div>
      </div>
    </div>
  );
}

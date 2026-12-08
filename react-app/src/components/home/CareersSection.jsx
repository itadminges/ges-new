import { Link } from 'react-router-dom';

export function CareersSection() {
  return (
    <section className="ges-section container" aria-labelledby="home-cta-title">
      <div className="ges-cta">
        <img className="ges-cta_bg" src="/assets/img/about/s3.jpg" alt="" loading="lazy" />
        <div className="ges-cta_inner">
          <h2 id="home-cta-title" className="ges-cta_title">
            Come reinvent education <em>with us</em>
          </h2>
          <p className="ges-cta_text">
            Join a team of educators shaping the future of learning in Oman, or bring the GES model to your community.
          </p>
          <div className="ges-cta_actions">
            <Link className="ges-btn -light" to="/careers">
              Work at GES
            </Link>
            <Link className="ges-btn -ghost" to="/contact">
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

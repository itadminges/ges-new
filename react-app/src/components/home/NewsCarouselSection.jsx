import { Link } from 'react-router-dom';
import { NEWS_ITEMS } from '../../data/gesData';
import { SectionHeader } from './SectionHeader';

// Latest three English stories for the homepage
const FEATURED_NEWS = NEWS_ITEMS.filter((n) => !/[؀-ۿ]/.test(n.title)).slice(0, 3);

export function NewsCarouselSection() {
  return (
    <section className="ges-section container" aria-labelledby="home-news-title">
      <SectionHeader
        id="home-news-title"
        eyebrow="In the news"
        title="GES in the media"
        linkTo="/news"
        linkLabel="All news"
      />

      <div className="ges-cards">
        {FEATURED_NEWS.map((item) => (
          <Link
            key={item.slug}
            to={`/news?article=${encodeURIComponent(item.slug)}`}
            className="ges-card"
          >
            <div className="ges-card_media -short">
              <img src={item.img} alt="" loading="lazy" />
            </div>
            <div className="ges-card_body">
              <p className="ges-card_meta">
                {item.date} · {item.author}
              </p>
              <h3 className="ges-card_title">{item.title}</h3>
              <span className="ges-card_more">
                Read more <span aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

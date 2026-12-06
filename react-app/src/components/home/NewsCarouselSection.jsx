import { useState } from 'react';
import { Link } from 'react-router-dom';
import { NEWS_ITEMS } from '../../data/gesData';

const FEATURED_NEWS = NEWS_ITEMS.slice(0, 8);

export function NewsCarouselSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const maxIndex = Math.max(0, FEATURED_NEWS.length - 1);

  return (
    <div data-layout="carousel_news" className="c-carousel-news overflow-hidden my-fluid-3xl pt-fluid-xl">
      <h2
        className="heading-xxl font-accent text-center container mb-fluid-md parallax"
        data-scroll
        data-scroll-speed="0.05"
      >
        In The News
      </h2>

      <c-carousel-tiles class="block container-small box-content">
        <div className="swiper overflow-visible!">
          <div
            className="swiper-wrapper overflow-visible"
            style={{
              display: 'flex',
              gap: '24px',
              transform: `translate3d(-${activeIndex * 380}px, 0, 0)`,
              transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {FEATURED_NEWS.map((item, idx) => {
              const isActiveOrNext = idx === activeIndex || idx === activeIndex + 1;
              return (
                <div
                  key={item.slug}
                  className={`swiper-slide flex! flex-col self-stretch h-auto! ${
                    idx === activeIndex ? 'swiper-slide-active' : idx === activeIndex + 1 ? 'swiper-slide-next' : ''
                  }`}
                  style={{ flex: '0 0 356px', maxWidth: '356px' }}
                >
                  <div
                    className={`h-full transition-transform duration-300 ${
                      isActiveOrNext ? 'rotate-0' : 'rotate-3'
                    }`}
                  >
                    <div className="c-tile-news is-inview" data-scroll data-scroll-css-progress>
                      <div className="c-tile-news_inner">
                        <div className="c-tile-news_content">
                          <div className="c-tile-news_content_top">
                            <time className="text-gray-400" dateTime={item.date}>
                              {item.date}
                            </time>
                            <p className="c-tile-news_title">{item.title}</p>
                            <span className="body-xs text-navy-100 block mt-2">{item.author}</span>
                          </div>
                          <div>
                            <div className="c-button -navy -icon -with-icon c-tile-news_button">
                              <span className="c-button_inner">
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
                            </div>
                          </div>
                        </div>

                        <div className="c-tile-news_media">
                          <div className="c-tile-news_media_inner">
                            <figure
                              className="c-image -background c-tile-news_image -lazy-load -cover -square is-loaded"
                              style={{ '--aspect-ratio': '350/350' }}
                            >
                              <picture className="c-image_inner">
                                <img
                                  width="350"
                                  height="350"
                                  className="c-image_img"
                                  alt={item.title}
                                  src={item.img}
                                  style={{ objectPosition: '50% 50%', objectFit: 'cover' }}
                                />
                              </picture>
                            </figure>
                          </div>
                        </div>
                      </div>

                      <Link className="c-tile-news_link" to={`/news?article=${encodeURIComponent(item.slug)}`}>
                        <span className="sr-only">Read article: {item.title}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="gap-unit-lg my-unit-lg max-md:flex max-md:flex-col max-md:items-center max-md:justify-between md:grid md:grid-cols-3">
            <div className="md:col-start-2 md:text-center">
              <div className="inline-flex gap-3">
                <button
                  className="c-button -navy -large -icon -with-icon"
                  type="button"
                  onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                  disabled={activeIndex === 0}
                  aria-label="Previous"
                >
                  <span className="c-button_inner">
                    <span className="c-button_label">Previous</span>
                    <span className="c-button_icon -default">
                      <span className="c-icon c-button_icon_svg">
                        <svg className="svg-arrow-left" aria-hidden="true">
                          <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#arrow-left" />
                        </svg>
                      </span>
                    </span>
                    <span className="c-button_icon -hover">
                      <span className="c-icon c-button_icon_svg">
                        <svg className="svg-arrow-left" aria-hidden="true">
                          <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#arrow-left" />
                        </svg>
                      </span>
                    </span>
                  </span>
                </button>
                <button
                  className="c-button -navy -large -icon -with-icon"
                  type="button"
                  onClick={() => setActiveIndex((prev) => Math.min(maxIndex, prev + 1))}
                  disabled={activeIndex === maxIndex}
                  aria-label="Next"
                >
                  <span className="c-button_inner">
                    <span className="c-button_label">Next</span>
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
                </button>
              </div>
            </div>
            <div className="md:text-right flex items-center justify-end">
              <Link className="c-button -grey -large -with-icon" to="/news">
                <span className="c-button_inner">
                  <span className="c-button_label">All News</span>
                  <span className="c-button_icon -default">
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
      </c-carousel-tiles>
    </div>
  );
}

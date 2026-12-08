import { Link } from 'react-router-dom';
import { SCHOOLS_DATA, OPERATIONAL_PILLARS } from '../../data/gesData';

const GRID_CARDS = [
  {
    title: SCHOOLS_DATA[0].name,
    href: '/schools#sips',
    theme: 'theme-csa-primaire-dorval',
    emblem: 'emblem-csa-primaire-dorval',
    image: SCHOOLS_DATA[0].mainImg,
  },
  {
    title: SCHOOLS_DATA[1].name,
    href: '/schools#qurum',
    theme: 'theme-csa-primaire-outremont',
    emblem: 'emblem-csa-primaire-outremont',
    image: SCHOOLS_DATA[1].mainImg,
  },
  {
    title: SCHOOLS_DATA[2].name,
    href: '/schools#mouj',
    theme: 'theme-csa-primaire-rosemont',
    emblem: 'emblem-csa-primaire-rosemont',
    image: SCHOOLS_DATA[2].mainImg,
  },
  {
    title: 'Private Schools',
    href: '/operational#private-schools',
    theme: 'theme-csa-secondaire-dorval',
    emblem: 'emblem-csa-secondaire-dorval',
    image: OPERATIONAL_PILLARS[0].img,
  },
  {
    title: 'Public-Private Partnerships (PPP)',
    href: '/operational#ppp',
    theme: 'theme-csa-secondaire-lachine',
    emblem: 'emblem-csa-secondaire-lachine',
    image: OPERATIONAL_PILLARS[1].img,
  },
  {
    title: 'Licensed Schools & Master Franchise',
    href: '/operational#licensed-schools',
    theme: 'theme-csa-collegial-lachine',
    emblem: 'emblem-csa-collegial-lachine',
    image: OPERATIONAL_PILLARS[2].img,
  },
];

export function SchoolsSection() {
  return (
    <div id="schools" className="c-family-grid -contained">
      <span className="c-family-grid_title parallax" data-scroll data-scroll-speed="0.05">
        Discover our schools &amp; models
      </span>

      <div className="c-family-grid_list">
        {GRID_CARDS.map((card, idx) => (
          <div
            key={idx}
            className="c-family-grid_item is-inview"
            data-scroll
            data-scroll-css-progress
          >
            <article className={`c-family-grid_tile ${card.theme}`}>
              <span className="c-family-grid_item-title">{card.title}</span>

              <div className={`c-emblem bg-secondary text-primary -small c-family-grid_emblem ${card.theme}`}>
                <span className="c-icon c-emblem_icon">
                  <svg className={`svg-${card.emblem}`} aria-hidden="true">
                    <use href={`/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#${card.emblem}`} />
                  </svg>
                </span>
              </div>

              <div className="c-family-grid_item-image">
                <figure
                  className="c-image -background -lazy-load -cover is-loaded"
                  style={{ '--aspect-ratio': '640/480' }}
                >
                  <picture className="c-image_inner">
                    <img
                      width="640"
                      height="480"
                      className="c-image_img"
                      alt={card.title}
                      src={card.image}
                      style={{ objectPosition: '50% 50%' }}
                    />
                  </picture>
                </figure>
              </div>

              <Link className="c-family-grid_item-link" to={card.href}>
                <span className="sr-only">{card.title}</span>
              </Link>
            </article>
          </div>
        ))}
      </div>
    </div>
  );
}

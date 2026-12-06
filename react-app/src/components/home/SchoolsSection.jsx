import { Link } from 'react-router-dom';
import { SCHOOLS_DATA, OPERATIONAL_PILLARS } from '../../data/gesData';

const GRID_CARDS = [
  {
    title: SCHOOLS_DATA[0].name,
    subtitle: SCHOOLS_DATA[0].location,
    href: '/schools#sips',
    theme: SCHOOLS_DATA[0].theme,
    emblem: SCHOOLS_DATA[0].emblem,
    image: SCHOOLS_DATA[0].mainImg,
  },
  {
    title: SCHOOLS_DATA[1].name,
    subtitle: SCHOOLS_DATA[1].location,
    href: '/schools#qurum',
    theme: SCHOOLS_DATA[1].theme,
    emblem: SCHOOLS_DATA[1].emblem,
    image: SCHOOLS_DATA[1].mainImg,
  },
  {
    title: SCHOOLS_DATA[2].name,
    subtitle: SCHOOLS_DATA[2].location,
    href: '/schools#mouj',
    theme: SCHOOLS_DATA[2].theme,
    emblem: SCHOOLS_DATA[2].emblem,
    image: SCHOOLS_DATA[2].mainImg,
  },
  {
    title: 'Private Schools & Complete Management',
    subtitle: 'Pre-K / K-12 World-Class Institutions',
    href: '/operational#private-schools',
    theme: OPERATIONAL_PILLARS[0].theme,
    emblem: OPERATIONAL_PILLARS[0].emblem,
    image: OPERATIONAL_PILLARS[0].img,
  },
  {
    title: 'Public-Private Partnerships (PPP)',
    subtitle: 'Aligned with Oman Vision 2040',
    href: '/operational#ppp',
    theme: OPERATIONAL_PILLARS[1].theme,
    emblem: OPERATIONAL_PILLARS[1].emblem,
    image: OPERATIONAL_PILLARS[1].img,
  },
  {
    title: 'Licensed Schools & Master Franchise',
    subtitle: 'Regional Expansion & Proven IP',
    href: '/operational#licensed-schools',
    theme: OPERATIONAL_PILLARS[2].theme,
    emblem: OPERATIONAL_PILLARS[2].emblem,
    image: OPERATIONAL_PILLARS[2].img,
  },
];

export function SchoolsSection() {
  return (
    <div id="schools" className="c-family-grid -contained">
      <span className="c-family-grid_title parallax" data-scroll data-scroll-speed="0.05">
        Discover GES Schools &amp; Models
      </span>

      <div className="c-family-grid_list">
        {GRID_CARDS.map((card, idx) => (
          <div
            key={idx}
            className="c-family-grid_item is-inview"
            data-scroll
            data-scroll-css-progress
            style={{ '--progress': '1' }}
          >
            <article
              className={`c-family-grid_tile ${card.theme}`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                overflow: 'hidden',
                padding: 0,
              }}
            >
              <div style={{ width: '100%', height: '185px', overflow: 'hidden', position: 'relative' }}>
                <img
                  src={card.image}
                  alt={card.title}
                  width="640"
                  height="480"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>

              <div
                style={{
                  padding: '1.25rem',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  flex: 1,
                }}
              >
                <div>
                  <span className="c-family-grid_item-title" style={{ display: 'block' }}>
                    {card.title}
                  </span>
                  <span style={{ fontSize: '0.82rem', opacity: 0.78, display: 'block', marginTop: '0.35rem' }}>
                    {card.subtitle}
                  </span>
                </div>

                <div className={`c-emblem bg-secondary text-primary -small c-family-grid_emblem ${card.theme}`}>
                  <span className="c-icon c-emblem_icon">
                    <svg className={`svg-${card.emblem}`} aria-hidden="true">
                      <use href={`/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#${card.emblem}`} />
                    </svg>
                  </span>
                </div>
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

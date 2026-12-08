import { Link } from 'react-router-dom';
import { SCHOOLS_DATA, OPERATIONAL_PILLARS } from '../../data/gesData';
import { SectionHeader } from './SectionHeader';

const MODEL_LABELS = {
  'private-schools': 'Private Schools',
  ppp: 'Public-Private Partnerships',
  'licensed-schools': 'Licensed Schools',
  'master-franchise': 'Master Franchise',
};

export function SchoolsSection() {
  return (
    <section id="schools" className="ges-section container" aria-labelledby="home-schools-title">
      <SectionHeader
        id="home-schools-title"
        eyebrow="Our schools"
        title="Three campuses, one standard of excellence"
        linkTo="/schools"
        linkLabel="All schools"
      />

      <div className="ges-cards">
        {SCHOOLS_DATA.map((school) => (
          <Link key={school.id} to={`/schools#${school.id}`} className="ges-card">
            <div className="ges-card_media">
              <img src={school.mainImg} alt={school.name} loading="lazy" />
            </div>
            <div className="ges-card_body">
              <h3 className="ges-card_title">{school.shortTitle}</h3>
              <p className="ges-card_meta">{school.location}</p>
              <p className="ges-card_text">{school.summary}</p>
              <span className="ges-card_more">
                View school <span aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="ges-models">
        <p className="ges-models_label">Our operational models</p>
        <ul>
          {OPERATIONAL_PILLARS.map((p) => (
            <li key={p.id}>
              <Link to={`/operational#${p.id}`}>{MODEL_LABELS[p.id] || p.title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

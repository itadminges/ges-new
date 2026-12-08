import { Link } from 'react-router-dom';

export function SectionHeader({ id, eyebrow, title, linkTo, linkLabel }) {
  return (
    <div className="ges-section_head">
      <div>
        {eyebrow && <p className="ges-section_eyebrow">{eyebrow}</p>}
        <h2 id={id} className="ges-section_title">
          {title}
        </h2>
      </div>
      {linkTo && (
        <Link className="ges-section_link" to={linkTo}>
          {linkLabel}
          <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}

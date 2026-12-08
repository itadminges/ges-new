import { Link } from 'react-router-dom';

// Page banner: photo with the title laid over it (no separate dark title band).
export function PageHero({ breadcrumbs = [], title, emphasis, subtitle, backgroundImage, cta }) {
  return (
    <header className={`ges-pagehero${backgroundImage ? '' : ' -plain'}`}>
      {backgroundImage && <img className="ges-pagehero_bg" src={backgroundImage} alt="" />}
      <div className="ges-pagehero_inner container">
        <nav aria-label="Breadcrumb">
          <ol className="ges-pagehero_crumbs">
            <li>
              <Link to="/">Home</Link>
            </li>
            {breadcrumbs.map((bc, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={bc.label} aria-current={isLast ? 'page' : undefined}>
                  {isLast || !bc.to ? <span>{bc.label}</span> : <Link to={bc.to}>{bc.label}</Link>}
                </li>
              );
            })}
          </ol>
        </nav>
        <h1 id="page-heading" className="ges-pagehero_title">
          {title}
          {emphasis && (
            <>
              {' '}
              <em>{emphasis}</em>
            </>
          )}
        </h1>
        {subtitle && <p className="ges-pagehero_text">{subtitle}</p>}
        {cta &&
          (cta.external ? (
            <a className="ges-btn -light" href={cta.href} target="_blank" rel="noopener noreferrer">
              {cta.label} <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <Link className="ges-btn -light" to={cta.href}>
              {cta.label} <span aria-hidden="true">→</span>
            </Link>
          ))}
      </div>
    </header>
  );
}

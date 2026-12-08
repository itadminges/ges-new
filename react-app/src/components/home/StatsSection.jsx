import { GES_STATS } from '../../data/gesData';

// Homepage shows the four headline figures only
const HOME_STATS = GES_STATS.slice(0, 4);

export function StatsSection() {
  return (
    <section className="container" aria-labelledby="home-stats-title">
      <h2 id="home-stats-title" className="sr-only">
        GES at a glance
      </h2>
      <ul className="ges-stats">
        {HOME_STATS.map((stat) => (
          <li key={stat.alt}>
            <img src={stat.icon} alt="" aria-hidden="true" />
            <strong>{stat.label}</strong>
            <span>{stat.description}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

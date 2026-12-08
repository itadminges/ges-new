import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';

export function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page not found | GES Quality Education';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <main className="relative transition-inner">
      <PageHero
        breadcrumbs={[{ label: 'Page not found' }]}
        title="Page not"
        emphasis="found"
        subtitle="The page you are looking for may have moved or no longer exists."
        backgroundImage="/assets/img/project-1.jpg"
      />
      <section className="ges-section container">
        <div className="ges-actions">
          <Link className="ges-btn -dark" to="/">Back to homepage</Link>
          <Link className="ges-btn -outline" to="/contact">Contact us</Link>
        </div>
      </section>
    </main>
  );
}

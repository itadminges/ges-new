import { useEffect } from 'react';
import { HeroSection } from './home/HeroSection';
import { StatsSection } from './home/StatsSection';
import { SchoolsSection } from './home/SchoolsSection';
import { NewsCarouselSection } from './home/NewsCarouselSection';
import { ExperienceSection } from './home/ExperienceSection';
import { CareersSection } from './home/CareersSection';
import { useScrollProgress } from '../utils/useScrollProgress';

export function HomePage() {
  useScrollProgress('home');

  useEffect(() => {
    document.title = 'GES Quality Education | Leading Private Education Group in Oman';
    document.body.className =
      'home wp-singular page-template page-template-front-page page-template-front-page-php page page-id-1 wp-theme-csa-common wp-child-theme-csa-corporation';
    document.documentElement.className = 'theme-csa-corporation theme-light has-js is-first-loaded is-ready';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <main className="relative transition-inner">
      <HeroSection />
      <div className="c-attachment">
        <StatsSection />
        <SchoolsSection />
        <NewsCarouselSection />
        <ExperienceSection />
        <CareersSection />
      </div>
    </main>
  );
}

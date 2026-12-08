import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';
import { HomePage } from './components/HomePage';
import { AboutPage } from './pages/AboutPage';
import { SchoolsPage } from './pages/SchoolsPage';
import { OperationalPage } from './pages/OperationalPage';
import { PartnerPage } from './pages/PartnerPage';
import { CareersPage } from './pages/CareersPage';
import { NewsPage } from './pages/NewsPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { useScrollProgress } from './utils/useScrollProgress';

function AppRoutes({ searchIndex }) {
  const location = useLocation();
  useScrollProgress(location.pathname + location.search);

  return (
    <div id="swup" className="transition-default">
      <Header searchIndex={searchIndex} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="//" element={<Navigate to="/" replace />} />
        <Route path="/index.php" element={<Navigate to="/" replace />} />

        {/* Authentic GES Routes */}
        <Route path="/about" element={<AboutPage focusSection="about" />} />
        <Route path="/about.php" element={<Navigate to="/about" replace />} />
        <Route path="/vision" element={<AboutPage focusSection="vision" />} />
        <Route path="/leadership" element={<AboutPage focusSection="leadership" />} />

        <Route path="/schools" element={<SchoolsPage />} />
        <Route path="/schools.php" element={<Navigate to="/schools" replace />} />

        <Route path="/operational" element={<OperationalPage />} />
        <Route path="/operational.php" element={<Navigate to="/operational" replace />} />

        <Route path="/partner" element={<PartnerPage />} />
        <Route path="/partner.php" element={<Navigate to="/partner" replace />} />

        <Route path="/careers" element={<CareersPage />} />
        <Route path="/careers.php" element={<Navigate to="/careers" replace />} />

        <Route path="/news" element={<NewsPage />} />
        <Route path="/news.php" element={<Navigate to="/news" replace />} />

        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contact.php" element={<Navigate to="/contact" replace />} />

        <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
        <Route path="/terms" element={<LegalPage type="terms" />} />
        <Route path="/cookies" element={<LegalPage type="cookies" />} />


        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default function App() {
  const [searchIndex, setSearchIndex] = useState([]);

  useEffect(() => {
    fetch('/search-index.json')
      .then((r) => r.json())
      .then(setSearchIndex)
      .catch(console.error);
  }, []);

  return (
    <BrowserRouter>
      <AppRoutes searchIndex={searchIndex} />
      <VideoModal />
    </BrowserRouter>
  );
}

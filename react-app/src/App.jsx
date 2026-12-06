import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';
import { PageView } from './components/PageView';

export default function App() {
  const [manifest, setManifest] = useState(null);
  const [searchIndex, setSearchIndex] = useState([]);

  useEffect(() => {
    fetch('/routes-manifest.json')
      .then((r) => r.json())
      .then(setManifest)
      .catch(console.error);

    fetch('/search-index.json')
      .then((r) => r.json())
      .then(setSearchIndex)
      .catch(console.error);
  }, []);

  return (
    <BrowserRouter>
      <div id="swup" className="transition-default">
        <Header searchIndex={searchIndex} />
        <Routes>
          <Route path="*" element={<PageView manifest={manifest} />} />
        </Routes>
        <Footer />
      </div>
      <VideoModal />
    </BrowserRouter>
  );
}

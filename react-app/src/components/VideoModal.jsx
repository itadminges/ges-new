import { useEffect, useState } from 'react';

export function openVideoModal(video) {
  window.dispatchEvent(new CustomEvent('ges:open-video', { detail: video }));
}

export function VideoModal() {
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    const onOpen = (e) => {
      setActiveVideo(e.detail || null);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('ges:open-video', onOpen);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('ges:open-video', onOpen);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  if (!activeVideo) {
    return <c-modal-video aria-hidden="true" />;
  }

  return (
    <c-modal-video
      class="is-visible"
      role="dialog"
      aria-modal="true"
      aria-label={activeVideo.title || 'GES Video'}
      onClick={(e) => {
        if (e.target === e.currentTarget) setActiveVideo(null);
      }}
      style={{
        backgroundColor: 'rgba(15, 23, 42, 0.88)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
      }}
    >
      <div className="c-modal-video_close">
        <button
          className="c-button -default -large -icon -with-icon"
          type="button"
          onClick={() => setActiveVideo(null)}
        >
          <span className="c-button_inner">
            <span className="c-button_label">Close video</span>
            <span className="c-button_icon -default">
              <span className="c-icon c-button_icon_svg">
                <svg className="svg-menu-close" aria-hidden="true">
                  <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#menu-close" />
                </svg>
              </span>
            </span>
            <span className="c-button_icon -hover">
              <span className="c-icon c-button_icon_svg">
                <svg className="svg-menu-close" aria-hidden="true">
                  <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#menu-close" />
                </svg>
              </span>
            </span>
          </span>
        </button>
      </div>
      <div className="c-modal-video_inner" data-inner style={{ maxWidth: '960px' }}>
        <iframe
          src={activeVideo.embedUrl}
          title={activeVideo.title || 'GES Video'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ border: 0, borderRadius: '16px', width: '100%', height: '100%' }}
        />
      </div>
    </c-modal-video>
  );
}

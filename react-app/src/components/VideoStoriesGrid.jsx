import { VIDEO_STORIES } from '../data/gesData';
import { openVideoModal } from './VideoModal';

export function VideoStoriesGrid() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {VIDEO_STORIES.map((video) => (
        <button
          key={video.id}
          type="button"
          onClick={() => openVideoModal(video)}
          className="text-left"
          style={{
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.16)',
            borderRadius: '16px',
            overflow: 'hidden',
            cursor: 'pointer',
            padding: 0,
            color: '#fff',
          }}
        >
          <div style={{ position: 'relative', aspectRatio: '16/9' }}>
            <img
              src={video.thumb}
              alt={video.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(15, 23, 42, 0.35)',
              }}
            >
              <span
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '999px',
                  background: '#fff',
                  color: '#17181c',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg className="svg-play" width="18" height="18" aria-hidden="true">
                  <use href="/wp-content/themes/csa-common/dist/sprite-2IzF-u6E.svg#play" />
                </svg>
              </span>
            </div>
          </div>
          <div style={{ padding: '1rem 1.25rem' }}>
            <span className="heading-xs font-sans" style={{ color: '#fff' }}>
              {video.title}
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}

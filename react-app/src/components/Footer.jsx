import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import layoutParts from '../generated/layoutParts.json';
import { handleInternalLinkClick } from '../utils/navigation';

export function Footer() {
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onClick = (e) => handleInternalLinkClick(e, navigate);
    el.addEventListener('click', onClick);
    return () => el.removeEventListener('click', onClick);
  }, [navigate]);

  return (
    <div
      ref={ref}
      dangerouslySetInnerHTML={{ __html: layoutParts.footerHtml }}
    />
  );
}

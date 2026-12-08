import { useEffect } from 'react';

export function useScrollProgress(depKey) {
  useEffect(() => {
    const scrollNodes = Array.from(document.querySelectorAll('[data-scroll]'));
    const progressNodes = Array.from(document.querySelectorAll('[data-scroll-css-progress]'));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
          }
        }
      },
      { threshold: 0.05 }
    );

    scrollNodes.forEach((node) => {
      if (node.hasAttribute('data-scroll-ignore-fold')) {
        node.classList.add('is-inview');
      }
      observer.observe(node);
    });

    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const vh = window.innerHeight || 900;
      for (const el of progressNodes) {
        const rect = el.getBoundingClientRect();
        const total = rect.height + vh;
        if (total <= 0) continue;
        // 0 when top enters bottom of viewport, 1 when bottom leaves top of viewport
        let p = (vh - rect.top) / total;
        p = Math.max(0, Math.min(1, p));

        if (el.classList.contains('c-standout-statistic_inner')) {
          // Keep sticky stats visible right as section enters and smoothly sweep across
          const stickySpan = Math.max(1, rect.height - vh);
          const entered = Math.max(0, -rect.top);
          const sp = Math.max(0, Math.min(1, entered / stickySpan));
          p = 0.06 + sp * 0.78;
        } else if (el.classList.contains('c-standout-diagonal_circle_inner')) {
          p = Math.max(0.25, Math.min(1, p * 1.4));
        }

        el.style.setProperty('--progress', p.toFixed(4));
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [depKey]);
}

import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';

interface DeferredSectionProps {
  id: string;
  minHeight: string;
  children: ReactNode;
}

export function DeferredSection({ id, minHeight, children }: DeferredSectionProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || shouldRender) return;

    const activate = () => setShouldRender(true);

    if (window.location.hash === `#${id}`) {
      const raf = requestAnimationFrame(activate);
      return () => cancelAnimationFrame(raf);
    }

    if (typeof IntersectionObserver === 'undefined') {
      const raf = requestAnimationFrame(activate);
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          activate();
          observer.disconnect();
        }
      },
      { rootMargin: '450px 0px', threshold: 0 }
    );

    observer.observe(el);

    const handleHashChange = () => {
      if (window.location.hash === `#${id}`) {
        activate();
        observer.disconnect();
      }
    };
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [id, shouldRender]);

  return (
    <div id={id} ref={hostRef} className="below-fold-section">
      {shouldRender ? (
        <Suspense fallback={<div style={{ minHeight }} aria-hidden="true" />}>
          {children}
        </Suspense>
      ) : (
        <div style={{ minHeight }} aria-hidden="true" />
      )}
    </div>
  );
}

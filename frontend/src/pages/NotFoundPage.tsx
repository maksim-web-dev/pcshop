import { useEffect } from 'react';
import { NotFoundContent } from '../components/domain/NotFoundContent';

export function NotFoundPage() {
  useEffect(() => {
    const prev = document.title;
    document.title = '404 — Page Not Found | PCShop';
    return () => { document.title = prev; };
  }, []);

  return (
    <main
      id="main-content"
      className="flex-1 bg-bg-page flex flex-col items-center justify-center"
    >
      <NotFoundContent />
    </main>
  );
}
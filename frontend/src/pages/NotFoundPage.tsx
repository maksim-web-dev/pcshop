import { NotFoundContent } from '../components/domain/NotFoundContent';

export function NotFoundPage() {
  return (
    <main
      id="main-content"
      className="flex-1 bg-bg-page flex flex-col items-center justify-center"
    >
      <NotFoundContent />
    </main>
  );
}

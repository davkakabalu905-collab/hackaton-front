import { Outlet } from 'react-router-dom';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { IS_FIXTURE_MODE } from '../services/http';

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      {IS_FIXTURE_MODE && (
        <div className="border-b border-or/40 bg-or/15">
          <p className="container-page py-1.5 text-center text-[12px] font-medium text-[#7A6528]">
            Mode démonstration — données fixtures locales, backend FastAPI non connecté.
          </p>
        </div>
      )}
      <main className="flex-1 py-6 sm:py-8">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}

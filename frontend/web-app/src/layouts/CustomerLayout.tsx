import { NavLink, Outlet } from 'react-router-dom';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { IS_FIXTURE_MODE } from '../services/http';

const TABS = [
  { to: '/customer/dashboard', label: 'Accueil', icon: 'M4 11l8-7 8 7v9H4z' },
  { to: '/customer/twin', label: 'Jumeau', icon: 'M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm-7 16c0-3 3.5-5 7-5s7 2 7 5' },
  { to: '/customer/recommendations', label: 'Conseils', icon: 'M12 3l2.4 5.4 5.6.6-4.2 4 1.2 5.6L12 16l-5 3.6L8.2 14 4 10l5.6-.6z' },
  { to: '/customer/orders', label: 'Commandes', icon: 'M5 6h14l-1 12H6zM9 6V4h6v2' },
  { to: '/customer/profile', label: 'Profil', icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 8h14' },
];

export function CustomerLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      {IS_FIXTURE_MODE && (
        <div className="border-b border-or/40 bg-or/15">
          <p className="container-page py-1.5 text-center text-[12px] font-medium text-[#7A6528]">
            Mode démonstration — données fixtures locales.
          </p>
        </div>
      )}
      <main className="flex-1 py-6 pb-24 sm:py-8 sm:pb-8">
        <Outlet />
      </main>
      <div className="sm:hidden">
        <SiteFooter />
      </div>
      <nav
        aria-label="Navigation de l'espace client"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-sable bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur sm:hidden"
      >
        <ul className="flex items-stretch justify-between">
          {TABS.map((tab) => (
            <li key={tab.to} className="flex-1">
              <NavLink
                to={tab.to}
                className={({ isActive }) =>
                  `flex flex-col items-center gap-0.5 px-1 py-2 text-[10.5px] font-semibold ${
                    isActive ? 'text-vert' : 'text-charbon/55'
                  }`
                }
              >
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <path d={tab.icon} />
                </svg>
                {tab.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

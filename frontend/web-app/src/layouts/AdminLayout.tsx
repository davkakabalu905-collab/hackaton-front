import { NavLink, Outlet } from 'react-router-dom';
import { SiteHeader } from './SiteHeader';
import { IS_FIXTURE_MODE } from '../services/http';

const LINKS = [
  { to: '/admin/dashboard', label: 'Tableau de bord' },
  { to: '/admin/products', label: 'Produits' },
  { to: '/admin/inventory', label: 'Stocks' },
  { to: '/admin/orders', label: 'Commandes' },
  { to: '/admin/clients', label: 'Clientes' },
  { to: '/admin/suppliers', label: 'Fournisseurs' },
  { to: '/admin/twins', label: 'Jumeaux' },
];

export function AdminLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF7F0]">
      <SiteHeader />
      {IS_FIXTURE_MODE && (
        <div className="border-b border-or/40 bg-or/15">
          <p className="container-page py-1.5 text-center text-[12px] font-medium text-[#7A6528]">
            Mode démonstration — données fixtures locales.
          </p>
        </div>
      )}
      <div className="container-page flex-1 py-5 sm:py-7">
        <div className="lg:grid lg:grid-cols-[210px_1fr] lg:gap-6">
          <nav aria-label="Navigation administration" className="-mx-4 mb-4 overflow-x-auto px-4 pb-1 lg:mx-0 lg:mb-0 lg:overflow-visible lg:px-0">
            <ul className="flex gap-1.5 lg:flex-col">
              {LINKS.map((link) => (
                <li key={link.to} className="shrink-0">
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `block whitespace-nowrap rounded-xl px-3 py-2 text-[13.5px] font-semibold transition ${
                        isActive ? 'bg-vert text-ivoire shadow-soft' : 'bg-white text-charbon/70 hover:text-vert'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <main className="min-w-0">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

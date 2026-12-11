import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../app/AuthContext';
import { useCart } from '../features/orders/CartContext';
import { LOGO } from '../app/media';

const PUBLIC_LINKS = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/shop', label: 'Boutique' },
  { to: '/about', label: 'À propos' },
  { to: '/contact', label: 'Contact' },
];

const CUSTOMER_LINKS = [
  { to: '/customer/dashboard', label: 'Tableau de bord' },
  { to: '/customer/twin', label: 'Mon jumeau' },
  { to: '/customer/recommendations', label: 'Recommandations' },
  { to: '/customer/orders', label: 'Commandes' },
];

const ADMIN_LINKS = [{ to: '/admin/dashboard', label: 'Administration' }];

function navClass({ isActive }: { isActive: boolean }): string {
  return [
    'relative rounded-lg px-2.5 py-1.5 text-[13.5px] font-medium transition',
    isActive ? 'text-vert after:absolute after:inset-x-2 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-or' : 'text-charbon/70 hover:text-vert',
  ].join(' ');
}

export function SiteHeader() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const spaceLinks = user && user.role === 'CUSTOMER' ? CUSTOMER_LINKS : user ? ADMIN_LINKS : [];
  const links = [...PUBLIC_LINKS, ...spaceLinks];

  return (
    <header className="sticky top-0 z-50 border-b border-sable/70 bg-ivoire/95 backdrop-blur">
      <div className="container-page flex h-14 items-center justify-between gap-3 sm:h-16">
        <Link to="/" className="flex min-w-0 items-center gap-2">
          <img src={LOGO} alt="" className="h-8 w-8 shrink-0 object-contain sm:h-9 sm:w-9" />
          <span className="min-w-0">
            <span className="block truncate font-display text-[15px] font-semibold leading-tight text-vert sm:text-base">
              AfroBeautyTwin-AI
            </span>
            <span className="hidden text-[10.5px] uppercase tracking-[0.16em] text-or sm:block">Soins africains</span>
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={'end' in link ? Boolean(link.end) : false} className={navClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <Link
            to="/cart"
            className="relative rounded-lg p-2 text-vert transition hover:bg-sable/50"
            aria-label={`Panier, ${count} article${count > 1 ? 's' : ''}`}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M3 4h2l2.2 10.4a2 2 0 0 0 2 1.6h7.4a2 2 0 0 0 2-1.6L20 7H6" />
              <circle cx="10" cy="20" r="1.4" />
              <circle cx="17" cy="20" r="1.4" />
            </svg>
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-or px-1 text-[10px] font-bold text-vert">
                {count}
              </span>
            )}
          </Link>

          {user ? (
            <div className="hidden items-center gap-1.5 sm:flex">
              <Link
                to={user.role === 'CUSTOMER' ? '/customer/dashboard' : '/admin/dashboard'}
                className="rounded-lg px-2.5 py-1.5 text-[13px] font-semibold text-vert hover:bg-sable/50"
              >
                {user.full_name.split(' ')[0]}
              </Link>
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                className="rounded-lg border border-sable bg-white px-2.5 py-1.5 text-[13px] font-medium text-charbon/70 hover:border-or"
              >
                Déconnexion
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden rounded-xl bg-vert px-3 py-1.5 text-[13px] font-semibold text-ivoire hover:bg-vert2 sm:inline-flex"
            >
              Connexion
            </Link>
          )}

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="rounded-lg p-2 text-vert transition hover:bg-sable/50 lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-sable bg-ivoire lg:hidden">
          <nav aria-label="Navigation mobile" className="container-page flex flex-col py-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={'end' in link ? Boolean(link.end) : false}
                className={({ isActive }) =>
                  `rounded-lg px-2 py-2.5 text-[14.5px] font-medium ${isActive ? 'bg-white text-vert' : 'text-charbon/75'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="mt-2 flex flex-wrap gap-2 border-t border-sable pt-3 pb-1">
              {user ? (
                <>
                  <Link to={user.role === 'CUSTOMER' ? '/customer/profile' : '/admin/dashboard'} className="chip">
                    Mon compte
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      navigate('/');
                    }}
                    className="chip"
                  >
                    Déconnexion
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="chip">
                    Se connecter
                  </Link>
                  <Link to="/register" className="chip">
                    Créer un compte
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

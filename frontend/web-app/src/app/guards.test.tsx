import { describe, expect, it, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthGate } from '../layouts/RouteGuards';
import { ToastProvider } from '../components/Toast';
import * as AuthModule from './AuthContext';

function renderGuard(role: 'CUSTOMER' | 'ADMIN' | null) {
  const login = vi.fn(async () => ({ id: 'u1', full_name: 'Awa Test', email: 'awa@test.fr', role: 'CUSTOMER' as const }));
  const register = vi.fn(async () => ({ id: 'u1', full_name: 'Awa Test', email: 'awa@test.fr', role: 'CUSTOMER' as const }));
  vi.spyOn(AuthModule, 'useAuth').mockReturnValue(
    role
      ? {
          status: 'authenticated',
          user: { id: 'u1', full_name: 'Awa Test', email: 'awa@test.fr', role },
          login,
          register,
          logout: vi.fn(),
        }
      : { status: 'anonymous', user: null, login, register, logout: vi.fn() },
  );
  return render(
    <MemoryRouter>
      <ToastProvider>
        <AuthGate roles={['CUSTOMER']}>
          <p>Contenu privé</p>
        </AuthGate>
      </ToastProvider>
    </MemoryRouter>,
  );
}

describe('AuthGate', () => {
  beforeEach(() => vi.restoreAllMocks());

  it('propose connexion et création de compte si non connecté', () => {
    renderGuard(null);
    expect(screen.getByText(/Connectez-vous pour continuer/i)).toBeInTheDocument();
    expect(screen.getByText('Se connecter')).toBeInTheDocument();
    expect(screen.getByText('Créer un compte')).toBeInTheDocument();
    expect(screen.queryByText('Contenu privé')).not.toBeInTheDocument();
  });

  it('affiche la page au client autorisé', () => {
    renderGuard('CUSTOMER');
    expect(screen.getByText('Contenu privé')).toBeInTheDocument();
  });

  it('refuse un rôle non autorisé côté interface', () => {
    renderGuard('ADMIN');
    expect(screen.getByText(/Accès non autorisé/i)).toBeInTheDocument();
  });
});

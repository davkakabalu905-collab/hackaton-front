import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { LoginPage } from './LoginPage';
import { ToastProvider } from '../../components/Toast';
import * as AuthModule from '../../app/AuthContext';

const login = vi.fn().mockResolvedValue(undefined);

const renderLogin = () =>
  render(
    <MemoryRouter>
      <ToastProvider>
        <LoginPage />
      </ToastProvider>
    </MemoryRouter>,
  );

describe('LoginPage', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    login.mockClear();
    vi.spyOn(AuthModule, 'useAuth').mockReturnValue({
      status: 'anonymous',
      user: null,
      login,
      register: vi.fn(),
      logout: vi.fn(),
    });
  });

  it('valide les champs avant tout appel au backend', async () => {
    const user = userEvent.setup();
    renderLogin();
    await user.click(screen.getByRole('button', { name: /Se connecter/i }));
    expect(await screen.findByText(/Adresse e-mail invalide/i)).toBeInTheDocument();
    expect(login).not.toHaveBeenCalled();
  });

  it('envoie les identifiants valides', async () => {
    const user = userEvent.setup();
    renderLogin();
    await user.type(screen.getByLabelText(/Adresse e-mail/i), 'client@demo.test');
    await user.type(screen.getByLabelText(/Mot de passe/i), 'Demo1234!');
    await user.click(screen.getByRole('button', { name: /Se connecter/i }));
    expect(login).toHaveBeenCalledWith({ email: 'client@demo.test', password: 'Demo1234!' });
  });
});

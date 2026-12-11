import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AuthShell } from './AuthShell';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { useAuth } from '../../app/AuthContext';
import { IS_FIXTURE_MODE } from '../../services/http';
import { ApiError } from '../../services/http';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const from = params.get('from');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    const next: Record<string, string> = {};
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) next.email = 'Adresse e-mail invalide.';
    if (password.length < 8) next.password = 'Le mot de passe comporte au moins 8 caractères.';
    setFieldErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    try {
      const user = await login(email, password);
      const fallback = user.role === 'CUSTOMER' ? '/customer/dashboard' : '/admin/dashboard';
      navigate(from && from.startsWith('/') ? from : fallback, { replace: true });
    } catch (caught) {
      if (caught instanceof ApiError) {
        setError(caught.message);
        const fields: Record<string, string> = {};
        caught.fields.forEach((field) => {
          fields[field.field] = field.message;
        });
        setFieldErrors(fields);
      } else {
        setError('Connexion impossible. Réessayez.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Se connecter"
      subtitle="Accédez à votre jumeau client, à vos recommandations et à vos commandes."
      footer={
        <>
          Pas encore de compte ?{' '}
          <Link to="/register" className="font-semibold text-vert2 link-underline">
            Créer un compte
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-3.5" noValidate>
        <Input
          label="Adresse e-mail"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={fieldErrors.email}
        />
        <Input
          label="Mot de passe"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={fieldErrors.password}
        />
        {error && (
          <p role="alert" className="rounded-xl border border-[#7A2E27]/25 bg-[#7A2E27]/5 px-3 py-2 text-[12.5px] text-[#7A2E27]">
            {error}
          </p>
        )}
        <Button type="submit" loading={submitting} className="w-full">
          Se connecter
        </Button>
      </form>
      {IS_FIXTURE_MODE && (
        <div className="mt-4 rounded-xl border border-or/40 bg-or/10 px-3 py-2.5 text-[12px] leading-relaxed text-[#7A6528]">
          <strong className="font-semibold">Mode démonstration</strong> — comptes de test :
          <br />
          client@demo.test · staff@demo.test · admin@demo.test
          <br />
          Mot de passe commun : Demo1234!
        </div>
      )}
    </AuthShell>
  );
}

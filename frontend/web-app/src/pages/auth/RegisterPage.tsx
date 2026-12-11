import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthShell } from './AuthShell';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { useAuth } from '../../app/AuthContext';
import { ApiError } from '../../services/http';

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) next.full_name = 'Indiquez votre nom complet.';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) next.email = 'Adresse e-mail invalide.';
    if (password.length < 8) next.password = 'Le mot de passe comporte au moins 8 caractères.';
    if (password !== confirm) next.confirm = 'Les mots de passe ne correspondent pas.';
    setFieldErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    try {
      await register(fullName, email, password);
      navigate('/customer/profile', { replace: true });
    } catch (caught) {
      if (caught instanceof ApiError) {
        setError(caught.message);
        const fields: Record<string, string> = {};
        caught.fields.forEach((field) => {
          fields[field.field] = field.message;
        });
        setFieldErrors(fields);
      } else {
        setError('Inscription impossible. Réessayez.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Créer un compte"
      subtitle="Un profil déclaré, des recommandations expliquées. Aucun diagnostic médical n'est réalisé."
      footer={
        <>
          Vous avez déjà un compte ?{' '}
          <Link to="/login" className="font-semibold text-vert2 link-underline">
            Se connecter
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-3.5" noValidate>
        <Input label="Nom complet" value={fullName} onChange={(e) => setFullName(e.target.value)} error={fieldErrors.full_name} autoComplete="name" />
        <Input
          label="Adresse e-mail"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={fieldErrors.email}
          autoComplete="email"
        />
        <Input
          label="Mot de passe"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldErrors.password}
          hint="8 caractères minimum."
          autoComplete="new-password"
        />
        <Input
          label="Confirmer le mot de passe"
          type="password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          error={fieldErrors.confirm}
          autoComplete="new-password"
        />
        {error && (
          <p role="alert" className="rounded-xl border border-[#7A2E27]/25 bg-[#7A2E27]/5 px-3 py-2 text-[12.5px] text-[#7A2E27]">
            {error}
          </p>
        )}
        <Button type="submit" loading={submitting} className="w-full">
          Créer mon compte
        </Button>
        <p className="text-[11.5px] leading-relaxed text-charbon/55">
          En créant un compte, vous acceptez que vos données de profil soient utilisées pour calculer vos recommandations. Aucune
          photographie n'est demandée à l'inscription.
        </p>
      </form>
    </AuthShell>
  );
}

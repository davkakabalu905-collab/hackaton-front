import { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useToast } from '../components/Toast';

/**
 * Le contrat API V3 n'expose AUCUN endpoint de contact. Le formulaire valide la
 * saisie localement puis indique explicitement que l'envoi serveur n'est pas
 * disponible : aucune requête simulée n'est présentée comme un envoi réel.
 */
export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const { push } = useToast();

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Votre nom est requis.';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) next.email = 'Adresse e-mail invalide.';
    if (message.trim().length < 20) next.message = 'Décrivez votre demande en 20 caractères minimum.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSent(true);
    push('Message validé. Aucun endpoint de contact n’est exposé par le contrat V3 : rien n’a été envoyé.', 'info');
  };

  return (
    <div className="container-page">
      <PageHeader
        eyebrow="Contact"
        title="Parler au salon"
        description="Une question sur un produit, une commande ou votre profil beauté."
        breadcrumb={[{ label: 'Accueil', to: '/' }, { label: 'Contact' }]}
      />
      <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
        <form onSubmit={submit} className="card space-y-3.5" noValidate>
          <Input label="Nom complet" value={name} onChange={(e) => setName(e.target.value)} error={errors.name} autoComplete="name" />
          <Input
            label="Adresse e-mail"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            autoComplete="email"
          />
          <div>
            <label htmlFor="contact-message" className="label">
              Votre message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className="field resize-y"
              aria-invalid={errors.message ? true : undefined}
              placeholder="Décrivez votre demande…"
            />
            {errors.message && <p className="mt-1 text-xs font-medium text-[#7A2E27]">{errors.message}</p>}
          </div>
          <Button type="submit">Valider le message</Button>
          {sent && (
            <p role="status" className="rounded-xl border border-or/40 bg-or/10 px-3 py-2 text-[12.5px] text-[#7A6528]">
              Formulaire valide. <strong>Aucun envoi n'a été effectué</strong> : le contrat API V3 ne prévoit pas d'endpoint de
              contact. Cette fonctionnalité est déclarée en attente du backend.
            </p>
          )}
        </form>
        <aside className="space-y-3">
          <div className="card">
            <h2 className="text-[17px]">Le salon</h2>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-charbon/70">
              AfroBeautyTwin-AI — MVP mono-salon. La marketplace multi-vendeurs est hors périmètre initial.
            </p>
          </div>
          <div className="card">
            <h2 className="text-[17px]">Support technique</h2>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-charbon/70">
              Pour signaler une anomalie d'interface, précisez la page, l'action et le code d'erreur affiché. Les messages d'erreur
              affichés proviennent du format commun <code className="rounded bg-sable/60 px-1">error.code</code> du contrat.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

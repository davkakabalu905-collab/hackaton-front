import { useState } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Select } from '../../components/Select';
import { useAsync } from '../../hooks/useAsync';
import { productsService } from '../../services/products';
import { feedbackService } from '../../services/feedback';
import { useToast } from '../../components/Toast';
import { ApiError } from '../../services/http';
import { FEEDBACK_TYPES, humanize } from '../../app/constants';

export function FeedbackPage() {
  const products = useAsync(() => productsService.list({ limit: 100 }), []);
  const { push } = useToast();
  const [productId, setProductId] = useState('');
  const [rating, setRating] = useState('4');
  const [type, setType] = useState('preference');
  const [comment, setComment] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    if (!productId) {
      setError('Sélectionnez un produit.');
      return;
    }
    setSending(true);
    try {
      await feedbackService.create({
        product_id: productId,
        rating: Number(rating),
        feedback_type: type,
        comment: comment.trim() || null,
      });
      push('Retour enregistré par le backend.', 'success');
      setComment('');
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : "L'envoi a échoué.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="container-page max-w-2xl">
      <PageHeader
        eyebrow="Retours"
        title="Votre retour d'expérience"
        description="Un retour peut alimenter l'historique de votre jumeau client. Il ne devient jamais automatiquement une preuve scientifique."
      />
      <form onSubmit={submit} className="card space-y-3.5" noValidate>
        <Select
          label="Produit concerné"
          value={productId}
          onChange={(event) => setProductId(event.target.value)}
          placeholder={products.status === 'success' ? 'Sélectionner un produit…' : 'Chargement…'}
          options={(products.data?.items ?? []).map((product) => ({ value: product.id, label: product.name }))}
        />
        <div className="grid gap-2 sm:grid-cols-2">
          <div>
            <label htmlFor="rating" className="label">
              Note (1 à 5)
            </label>
            <input
              id="rating"
              type="number"
              min={1}
              max={5}
              value={rating}
              onChange={(event) => setRating(event.target.value)}
              className="field"
            />
          </div>
          <Select
            label="Type de signal"
            value={type}
            onChange={(event) => setType(event.target.value)}
            options={FEEDBACK_TYPES.map((value) => ({ value, label: humanize(value) }))}
          />
        </div>
        <div>
          <label htmlFor="comment" className="label">
            Commentaire (facultatif)
          </label>
          <textarea id="comment" rows={4} value={comment} onChange={(event) => setComment(event.target.value)} className="field resize-y" />
        </div>
        {error && (
          <p role="alert" className="rounded-xl border border-[#7A2E27]/25 bg-[#7A2E27]/5 px-3 py-2 text-[12.5px] text-[#7A2E27]">
            {error}
          </p>
        )}
        <Button type="submit" loading={sending}>
          Envoyer mon retour
        </Button>
      </form>
      <p className="mt-3 text-[11.5px] text-charbon/50">
        <code className="rounded bg-sable/60 px-1">POST /feedback</code> — le client est déduit du jeton, jamais transmis par le navigateur.
      </p>
    </div>
  );
}

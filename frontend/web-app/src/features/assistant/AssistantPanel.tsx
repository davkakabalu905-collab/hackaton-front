import { Badge } from '../../components/Badge';

/**
 * Emplacement prévu pour l'assistant conversationnel.
 * Le contrat API V3 ne déclare AUCUN endpoint d'assistant / de chat :
 * le panneau reste donc explicitement inactif plutôt que simulé.
 */
export function AssistantPanel() {
  return (
    <section className="card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[17px]">Assistant beauté</h2>
        <Badge tone="muted">Bloqué par le contrat</Badge>
      </div>
      <p className="mt-1.5 text-[13px] leading-relaxed text-charbon/70">
        Aucune route d'assistant conversationnel n'est déclarée dans le contrat API V3. Plutôt que de simuler des réponses, cet espace reste
        inactif. Les recommandations expliquées restent accessibles via <code className="rounded bg-sable/60 px-1">POST /recommendations</code>.
      </p>
    </section>
  );
}

import { PageHeader } from '../../components/PageHeader';
import { Badge } from '../../components/Badge';
import { EmptyState } from '../../components/States';

export function AdminClientsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Clientes"
        title="Clientes du salon"
        description="Cet écran ne peut pas être alimenté par le contrat actuel : il est volontairement laissé vide plutôt que rempli de données fictives."
      />
      <div className="card mb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[16px]">Pourquoi cet écran est vide</h2>
          <Badge tone="gold">Endpoint manquant</Badge>
        </div>
        <ul className="mt-2 space-y-1.5 text-[13px] leading-relaxed text-charbon/75">
          <li>• Le contrat V3 expose <code className="rounded bg-sable/60 px-1">GET /auth/me</code> (compte courant) mais aucune route listant les comptes clientes.</li>
          <li>• <code className="rounded bg-sable/60 px-1">GET /customer-twins/me</code> ne concerne que le jumeau du compte connecté, jamais celui d'une autre personne.</li>
          <li>• Afficher une liste inventée donnerait l'illusion d'une fonctionnalité opérationnelle et d'une fuite de données possible.</li>
          <li>• Dès qu'une route <code className="rounded bg-sable/60 px-1">GET /customers</code> sera ajoutée au contrat, cet écran consommera ce service sans changement d'architecture.</li>
        </ul>
      </div>
      <EmptyState
        title="Aucune donnée cliente disponible"
        description="Fonctionnalité bloquée par l'absence d'endpoint dans le contrat API V3 — à arbitrer avec le responsable backend."
      />
    </div>
  );
}

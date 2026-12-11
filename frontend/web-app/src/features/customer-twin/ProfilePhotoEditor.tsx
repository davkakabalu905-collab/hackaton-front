import { useRef, useState } from 'react';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

/**
 * Édition locale de la photo de profil (mission V3, §7).
 *
 * CONTRAT MANQUANT : aucun endpoint de téléversement de photo n'existe dans le
 * contrat V3. Aucune sauvegarde serveur n'est simulée : l'aperçu, le recadrage,
 * le zoom et la rotation restent locaux, et l'envoi est désactivé.
 */
const MAX_BYTES = 4 * 1024 * 1024;
const ACCEPTED = ['image/png', 'image/jpeg', 'image/webp'];

export function ProfilePhotoEditor({ consent, onConsentChange }: { consent: boolean; onConsentChange: (value: boolean) => void }) {
  const [preview, setPreview] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const onFile = (file: File | undefined) => {
    setError(null);
    if (!file) return;
    if (!ACCEPTED.includes(file.type)) {
      setError('Format non accepté. Utilisez PNG, JPEG ou WebP.');
      return;
    }
    if (file.size > MAX_BYTES) {
      setError('Image trop lourde (4 Mo maximum).');
      return;
    }
    setPreview(URL.createObjectURL(file));
    setZoom(1);
    setRotation(0);
  };

  const cancel = () => {
    setPreview(null);
    setZoom(1);
    setRotation(0);
    setError(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <section className="card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[17px]">Photo de profil</h2>
        <Badge tone="gold">Facultative</Badge>
      </div>
      <p className="mt-1 text-[12.5px] leading-relaxed text-charbon/60">
        Le contrat API V3 ne fournit pas encore d'endpoint de téléversement. L'aperçu et le recadrage fonctionnent localement ;
        <strong className="font-semibold text-vert"> l'envoi réel reste désactivé</strong> jusqu'à ce que le backend expose son
        stockage et son mécanisme de consentement.
      </p>

      <div className="mt-3 flex flex-wrap items-start gap-3">
        <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-or bg-sable/60">
          {preview ? (
            <img
              src={preview}
              alt="Aperçu de la photo"
              className="h-full w-full object-cover transition-transform"
              style={{ transform: `scale(${zoom}) rotate(${rotation}deg)` }}
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-[11px] text-charbon/40">Aucune photo</span>
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <input
            ref={inputRef}
            type="file"
            accept={ACCEPTED.join(',')}
            onChange={(event) => onFile(event.target.files?.[0])}
            aria-label="Choisir une photo de profil"
            className="block w-full text-[12.5px] file:mr-2 file:rounded-lg file:border file:border-sable file:bg-white file:px-2.5 file:py-1.5 file:text-[12.5px] file:font-semibold file:text-vert"
          />
          {preview && (
            <>
              <div>
                <label htmlFor="photo-zoom" className="text-[11.5px] font-medium text-charbon/60">
                  Zoom
                </label>
                <input
                  id="photo-zoom"
                  type="range"
                  min="1"
                  max="2.4"
                  step="0.05"
                  value={zoom}
                  onChange={(event) => setZoom(Number(event.target.value))}
                  className="w-full accent-vert"
                />
              </div>
              <div>
                <label htmlFor="photo-rotation" className="text-[11.5px] font-medium text-charbon/60">
                  Rotation
                </label>
                <input
                  id="photo-rotation"
                  type="range"
                  min="0"
                  max="350"
                  step="10"
                  value={rotation}
                  onChange={(event) => setRotation(Number(event.target.value))}
                  className="w-full accent-vert"
                />
              </div>
            </>
          )}
          <label className="flex items-start gap-2 text-[12px] text-charbon/70">
            <input type="checkbox" checked={consent} onChange={(event) => onConsentChange(event.target.checked)} className="mt-0.5 h-3.5 w-3.5 accent-vert" />
            J'accepte explicitement le traitement de cette photographie à des fins de conseil cosmétique.
          </label>
          {error && <p className="text-[12px] font-medium text-[#7A2E27]">{error}</p>}
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={cancel} disabled={!preview}>
              Annuler
            </Button>
            <Button size="sm" disabled title="Aucun endpoint de téléversement dans le contrat V3">
              Confirmer (indisponible)
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

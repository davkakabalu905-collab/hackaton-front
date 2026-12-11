import { useMemo, useState } from 'react';
import type { CustomerTwin, CustomerTwinUpdate } from '../../types/api';
import {
  FRAGRANCE_PREFERENCES,
  HAIR_CONCERNS,
  HAIR_TYPES,
  POROSITIES,
  SCALP_CONDITIONS,
  SENSITIVITIES,
  SKIN_CONCERNS,
  SKIN_TYPES,
  TEXTURES,
  humanize,
} from '../../app/constants';
import { Button } from '../../components/Button';

type Step = 'hair' | 'skin' | 'preferences';

export function toUpdate(twin: CustomerTwin): CustomerTwinUpdate {
  return {
    hair_profile: twin.hair_profile,
    skin_profile: twin.skin_profile,
    preferences: twin.preferences,
    photo_consent: twin.photo_consent,
  };
}

function Chips({
  options,
  selected,
  onToggle,
  legend,
}: {
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
  legend: string;
}) {
  return (
    <fieldset>
      <legend className="label">{legend}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => {
          const active = selected.includes(option);
          return (
            <label
              key={option}
              className={`cursor-pointer rounded-full border px-3 py-1.5 text-[12.5px] transition ${
                active ? 'border-vert bg-vert text-ivoire' : 'border-sable bg-white text-vert hover:border-or'
              }`}
            >
              <input type="checkbox" className="sr-only" checked={active} onChange={() => onToggle(option)} />
              {humanize(option)}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function SingleChoice({
  options,
  value,
  onChange,
  legend,
}: {
  options: string[];
  value: string | null;
  onChange: (value: string) => void;
  legend: string;
}) {
  return (
    <fieldset>
      <legend className="label">{legend}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => (
          <label
            key={option}
            className={`cursor-pointer rounded-full border px-3 py-1.5 text-[12.5px] transition ${
              value === option ? 'border-vert bg-vert text-ivoire' : 'border-sable bg-white text-vert hover:border-or'
            }`}
          >
            <input type="radio" name={legend} className="sr-only" checked={value === option} onChange={() => onChange(option)} />
            {humanize(option)}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Questionnaire par étapes (mission V3, §2.C). Envoie l'objet COMPLET via PUT. */
export function ProfileWizard({
  twin,
  onSave,
  saving,
}: {
  twin: CustomerTwin;
  onSave: (update: CustomerTwinUpdate) => Promise<void>;
  saving: boolean;
}) {
  const [draft, setDraft] = useState<CustomerTwinUpdate>(() => toUpdate(twin));
  const [step, setStep] = useState<Step>('hair');
  const steps: Step[] = ['hair', 'skin', 'preferences'];
  const index = steps.indexOf(step);

  const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

  const current = useMemo(() => draft, [draft]);

  return (
    <div className="card">
      <div className="mb-3">
        <div className="flex items-center justify-between text-[11.5px] text-charbon/55">
          <span>
            Étape {index + 1} / {steps.length}
          </span>
          <span>{['Caractéristiques capillaires', 'Caractéristiques cutanées', 'Préférences'][index]}</span>
        </div>
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-sable">
          <div className="h-full rounded-full bg-gradient-to-r from-vert2 to-or transition-all" style={{ width: `${((index + 1) / steps.length) * 100}%` }} />
        </div>
      </div>

      <p className="mb-3 text-[12px] leading-relaxed text-charbon/55">
        Ces informations sont déclarées par vous. Elles ne constituent ni un diagnostic ni un avis médical.
      </p>

      {step === 'hair' && (
        <div className="space-y-3">
          <SingleChoice legend="Type de cheveux" options={HAIR_TYPES} value={draft.hair_profile.hair_type} onChange={(v) => setDraft({ ...draft, hair_profile: { ...draft.hair_profile, hair_type: v } })} />
          <SingleChoice legend="Texture" options={TEXTURES} value={draft.hair_profile.texture} onChange={(v) => setDraft({ ...draft, hair_profile: { ...draft.hair_profile, texture: v } })} />
          <SingleChoice legend="Porosité déclarée" options={POROSITIES} value={draft.hair_profile.porosity} onChange={(v) => setDraft({ ...draft, hair_profile: { ...draft.hair_profile, porosity: v } })} />
          <SingleChoice legend="État du cuir chevelu déclaré" options={SCALP_CONDITIONS} value={draft.hair_profile.scalp_condition} onChange={(v) => setDraft({ ...draft, hair_profile: { ...draft.hair_profile, scalp_condition: v } })} />
          <Chips legend="Préoccupations capillaires" options={HAIR_CONCERNS} selected={draft.hair_profile.concerns} onToggle={(v) => setDraft({ ...draft, hair_profile: { ...draft.hair_profile, concerns: toggle(draft.hair_profile.concerns, v) } })} />
        </div>
      )}

      {step === 'skin' && (
        <div className="space-y-3">
          <SingleChoice legend="Type de peau" options={SKIN_TYPES} value={draft.skin_profile.skin_type} onChange={(v) => setDraft({ ...draft, skin_profile: { ...draft.skin_profile, skin_type: v } })} />
          <Chips legend="Préoccupations cutanées" options={SKIN_CONCERNS} selected={draft.skin_profile.concerns} onToggle={(v) => setDraft({ ...draft, skin_profile: { ...draft.skin_profile, concerns: toggle(draft.skin_profile.concerns, v) } })} />
          <Chips legend="Sensibilités déclarées" options={SENSITIVITIES} selected={draft.skin_profile.sensitivities} onToggle={(v) => setDraft({ ...draft, skin_profile: { ...draft.skin_profile, sensitivities: toggle(draft.skin_profile.sensitivities, v) } })} />
        </div>
      )}

      {step === 'preferences' && (
        <div className="space-y-3">
          <Chips
            legend="Catégories préférées"
            options={['hair_care', 'skin_care', 'natural_cosmetics', 'oils_butters', 'accessories']}
            selected={draft.preferences.preferred_categories}
            onToggle={(v) => setDraft({ ...draft, preferences: { ...draft.preferences, preferred_categories: toggle(draft.preferences.preferred_categories, v) } })}
          />
          <SingleChoice
            legend="Préférence de parfum"
            options={FRAGRANCE_PREFERENCES}
            value={draft.preferences.fragrance_preference}
            onChange={(v) => setDraft({ ...draft, preferences: { ...draft.preferences, fragrance_preference: v } })}
          />
          <div className="grid gap-2 sm:grid-cols-3">
            <div>
              <label htmlFor="budget-min" className="label">
                Budget min
              </label>
              <input
                id="budget-min"
                type="number"
                min="0"
                step="0.01"
                value={draft.preferences.budget?.min ?? ''}
                onChange={(event) =>
                  setDraft({
                    ...draft,
                    preferences: {
                      ...draft.preferences,
                      budget: {
                        min: event.target.value || null,
                        max: draft.preferences.budget?.max ?? null,
                        currency: draft.preferences.budget?.currency ?? 'EUR',
                      },
                    },
                  })
                }
                className="field"
              />
            </div>
            <div>
              <label htmlFor="budget-max" className="label">
                Budget max
              </label>
              <input
                id="budget-max"
                type="number"
                min="0"
                step="0.01"
                value={draft.preferences.budget?.max ?? ''}
                onChange={(event) =>
                  setDraft({
                    ...draft,
                    preferences: {
                      ...draft.preferences,
                      budget: {
                        min: draft.preferences.budget?.min ?? null,
                        max: event.target.value || null,
                        currency: draft.preferences.budget?.currency ?? 'EUR',
                      },
                    },
                  })
                }
                className="field"
              />
            </div>
            <div>
              <label htmlFor="budget-cur" className="label">
                Devise
              </label>
              <select
                id="budget-cur"
                value={draft.preferences.budget?.currency ?? 'EUR'}
                onChange={(event) =>
                  setDraft({
                    ...draft,
                    preferences: {
                      ...draft.preferences,
                      budget: {
                        min: draft.preferences.budget?.min ?? null,
                        max: draft.preferences.budget?.max ?? null,
                        currency: event.target.value,
                      },
                    },
                  })
                }
                className="field"
              >
                {['EUR', 'USD', 'XOF', 'XAF', 'MAD', 'NGN'].map((currency) => (
                  <option key={currency} value={currency}>
                    {currency}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between gap-2">
        <Button variant="secondary" size="sm" onClick={() => setStep(steps[Math.max(0, index - 1)])} disabled={index === 0}>
          ← Retour
        </Button>
        {index < steps.length - 1 ? (
          <Button size="sm" onClick={() => setStep(steps[index + 1])}>
            Continuer →
          </Button>
        ) : (
          <Button size="sm" loading={saving} onClick={() => onSave(current)}>
            Enregistrer le profil
          </Button>
        )}
      </div>
    </div>
  );
}

import { useId, type InputHTMLAttributes } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
  /** Masque visuellement le libellé mais le conserve pour les lecteurs d'écran. */
  hideLabel?: boolean;
}

export function Input({ label, hint, error, hideLabel = false, id, className = '', ...rest }: InputProps) {
  const generated = useId();
  const inputId = id ?? generated;
  const describedBy = [hint ? `${inputId}-hint` : null, error ? `${inputId}-error` : null].filter(Boolean).join(' ');

  return (
    <div>
      <label htmlFor={inputId} className={hideLabel ? 'sr-only' : 'label'}>
        {label}
      </label>
      <input
        id={inputId}
        className={`field ${error ? 'border-[#7A2E27]' : ''} ${className}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        {...rest}
      />
      {hint && !error && (
        <p id={`${inputId}-hint`} className="mt-1 text-xs text-charbon/60">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${inputId}-error`} className="mt-1 text-xs font-medium text-[#7A2E27]">
          {error}
        </p>
      )}
    </div>
  );
}

import { useId, type SelectHTMLAttributes } from 'react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  label: string;
  options: SelectOption[];
  placeholder?: string;
  hideLabel?: boolean;
  error?: string;
}

export function Select({ label, options, placeholder, hideLabel = false, error, id, className = '', ...rest }: SelectProps) {
  const generated = useId();
  const selectId = id ?? generated;
  return (
    <div>
      <label htmlFor={selectId} className={hideLabel ? 'sr-only' : 'label'}>
        {label}
      </label>
      <select
        id={selectId}
        className={`field ${error ? 'border-[#7A2E27]' : ''} ${className}`}
        aria-invalid={error ? true : undefined}
        {...rest}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-xs font-medium text-[#7A2E27]">{error}</p>}
    </div>
  );
}

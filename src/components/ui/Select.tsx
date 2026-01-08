import React from 'react';
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: {
    value: string;
    label: string;
  }[];
  className?: string;
}
export function Select({
  label,
  error,
  options,
  className = '',
  id,
  ...props
}: SelectProps) {
  const selectId = id || (props.name ? props.name.toString() : Math.random().toString(36).substr(2, 9));
  return <div className="w-full">
      {label && <label htmlFor={selectId} className="block text-sm font-medium text-foreground mb-1">
          {label}
        </label>}
      <select id={selectId} className={`
          flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm 
          focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent 
          disabled:cursor-not-allowed disabled:opacity-50
          ${error ? 'border-destructive focus:ring-destructive' : ''}
          ${className}
        `} {...props}>
        {options.map(option => <option key={option.value} value={option.value}>
            {option.label}
          </option>)}
      </select>
      {error && <p className="mt-1 text-sm text-destructive">{error}</p>}
    </div>;
}
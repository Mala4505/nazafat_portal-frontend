import React from 'react';
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  className?: string;
}
export function Input({
  label,
  error,
  className = '',
  id,
  ...props
}: InputProps) {
  const inputId = id || props.name as string || Math.random().toString(36).substring(2, 9);
  return <div className="w-full">
      {label && <label htmlFor={inputId} className="block text-sm font-medium text-foreground mb-1">
          {label}
        </label>}
      <input id={inputId} className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground 
          focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent 
          disabled:cursor-not-allowed disabled:opacity-50 
          ${error ? 'border-destructive focus:ring-destructive' : ''} 
          ${className}`} {...props} />
      {error && <p className="mt-1 text-sm text-destructive">{error}</p>}
    </div>;
}
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  className?: string;
}

/**
 * Custom Input component utilizing soft pink outlines on focus,
 * clean typography, and a subtle inner shadow.
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', type = 'text', ...props }, ref) => {
    return (
      <div className="flex flex-col gap-2 w-full text-left">
        {label && (
          <label className="text-xs font-extrabold text-pink-500/80 tracking-widest uppercase pl-1">
            {label}
          </label>
        )}
        <input
          ref={ref}
          type={type}
          className={`w-full px-4 py-3 rounded-2xl bg-white/80 border border-pink-200/60 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-pink-400 focus:ring-4 focus:ring-pink-100/50 transition-all duration-200 shadow-[inset_0_2px_4px_rgba(255,182,193,0.04)] text-sm ${
            error ? 'border-rose-300 focus:ring-rose-100/50 focus:border-rose-400' : ''
          } ${className}`}
          {...props}
        />
        {error && (
          <span className="text-xs font-bold text-rose-500 pl-1 animate-pulse">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

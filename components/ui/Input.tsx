import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  className = '',
  id,
  ...props
}) => {
  return (
    <div className="w-full flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={id}
          className="font-mono text-xs font-bold uppercase tracking-wider text-[#111111]/80 px-1"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        className={`w-full px-4 py-3 bg-white border-[2.5px] border-[#111111] font-body font-semibold text-[#111111] outline-none transition-all placeholder:text-[#111111]/30 focus:shadow-[4px_4px_0px_#6366F1] focus:-translate-y-[2px] focus:translate-x-[-2px] disabled:opacity-50 ${className}`}
        {...props}
      />
      {error && (
        <span className="font-mono text-xs font-bold text-red-600 px-1">
          {error}
        </span>
      )}
    </div>
  );
};

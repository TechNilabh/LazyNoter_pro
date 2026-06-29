import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  shadowColor?: string;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  shadowColor = '#111111',
  hoverable = false,
  ...props
}) => {
  const baseStyles = 'bg-white border-[2.5px] border-[#111111] p-6 rounded-lg transition-all duration-100';
  const shadowStyle = {
    boxShadow: `4px 4px 0px ${shadowColor}`,
  };

  const hoverClass = hoverable
    ? 'hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#111111] active:translate-x-[0px] active:translate-y-[0px] active:shadow-[4px_4px_0px_#111111]'
    : '';

  return (
    <div
      className={`${baseStyles} ${hoverClass} ${className}`}
      style={shadowStyle}
      {...props}
    >
      {children}
    </div>
  );
};

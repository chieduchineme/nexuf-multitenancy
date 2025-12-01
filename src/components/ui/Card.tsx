import React from 'react';
interface CardProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
  onClick?: () => void;
}
export function Card({
  children,
  className = '',
  noPadding = false,
  onClick
}: CardProps) {
  return <div className={`bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden ${onClick ? 'cursor-pointer hover:border-slate-300 hover:shadow-md transition-all duration-200' : ''} ${className}`} onClick={onClick}>
      <div className={noPadding ? '' : 'p-6'}>{children}</div>
    </div>;
}
export function CardHeader({
  children,
  className = ''
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`mb-4 ${className}`}>{children}</div>;
}
export function CardTitle({
  children,
  className = ''
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <h3 className={`text-lg font-semibold text-slate-900 ${className}`}>
      {children}
    </h3>;
}
export function CardDescription({
  children,
  className = ''
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={`text-sm text-slate-500 ${className}`}>{children}</p>;
}
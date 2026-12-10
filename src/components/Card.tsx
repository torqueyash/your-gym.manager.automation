import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function Card({ children, className = '', onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`bg-ink-850 border border-white/[0.06] rounded-card shadow-card ${onClick ? 'cursor-pointer hover:border-lime/30 transition-colors duration-200' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

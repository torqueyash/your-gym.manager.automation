import type { ReactNode } from 'react';
import Card from './Card';

interface SectionCardProps {
  icon: ReactNode;
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function SectionCard({ icon, title, action, children, className = '', delay = 0 }: SectionCardProps) {
  return (
    <Card className={`animate-fade-up ${className}`} >
      <div style={{ animationDelay: `${delay}ms` }} className="animate-fade-up">
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-lime/10 text-lime flex items-center justify-center shrink-0">{icon}</span>
            <h2 className="font-bold text-[15px] sm:text-base truncate">{title}</h2>
          </div>
          {action}
        </div>
        <div className="px-5 pb-5">{children}</div>
      </div>
    </Card>
  );
}

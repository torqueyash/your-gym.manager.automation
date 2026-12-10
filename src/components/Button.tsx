interface Props {
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
  className?: string;
}

const variants = {
  primary: 'bg-lime text-ink-950 hover:bg-lime-soft active:scale-[0.98] shadow-glow',
  secondary: 'bg-ink-800 text-white border border-white/10 hover:bg-ink-700 active:scale-[0.98]',
  danger: 'bg-red-500/90 text-white hover:bg-red-500 active:scale-[0.98]',
};

export default function Button({ label, onClick, disabled, loading, variant = 'primary', className = '' }: Props) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 h-12 px-6 rounded-btn font-extrabold text-[15px] transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 ${variants[variant]} ${className}`}
    >
      {loading && (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {label}
    </button>
  );
}

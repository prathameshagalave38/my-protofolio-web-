import { useMemo } from 'react';

export default function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary', // 'primary', 'secondary', 'outline', 'ghost'
  size = 'md',        // 'sm', 'md', 'lg'
  disabled = false,
  className = '',
  icon: Icon
}) {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const variantClasses = useMemo(() => {
    switch (variant) {
      case 'secondary':
        return 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700';
      case 'outline':
        return 'bg-transparent border border-slate-700 hover:border-slate-500 text-slate-300';
      case 'ghost':
        return 'bg-transparent hover:bg-slate-900 text-slate-400 hover:text-slate-200';
      case 'primary':
      default:
        return 'bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold shadow-lg shadow-sky-500/10';
    }
  }, [variant]);

  const sizeClasses = useMemo(() => {
    switch (size) {
      case 'sm':
        return 'px-3 py-1.5 text-xs';
      case 'lg':
        return 'px-6 py-3 text-base';
      case 'md':
      default:
        return 'px-4.5 py-2.5 text-sm';
    }
  }, [size]);

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses} ${sizeClasses} ${className}`}
    >
      {Icon && <Icon className="w-4 h-4 mr-2" />}
      {children}
    </button>
  );
}

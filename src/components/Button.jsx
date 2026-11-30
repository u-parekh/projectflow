const VARIANTS = {
  primary: 'bg-indigo-600 text-white shadow-xs hover:bg-indigo-500',
  secondary: 'bg-white text-zinc-800 shadow-xs ring-1 ring-inset ring-zinc-300 hover:bg-zinc-50',
  danger: 'bg-red-600 text-white shadow-xs hover:bg-red-500',
};

export function Button({ variant = 'primary', icon: Icon, type = 'button', className = '', children, ...props }) {
  return (
    <button
      type={type}
      className={`focus-ring inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {Icon && <Icon className="size-4" aria-hidden="true" />}
      {children}
    </button>
  );
}

export function IconButton({ icon: Icon, label, tone = 'default', className = '', ...props }) {
  const toneClass =
    tone === 'danger' ? 'hover:bg-red-50 hover:text-red-600' : 'hover:bg-zinc-100 hover:text-zinc-900';
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`focus-ring inline-flex size-8 items-center justify-center rounded-md text-zinc-500 transition-colors ${toneClass} ${className}`}
      {...props}
    >
      <Icon className="size-4" aria-hidden="true" />
    </button>
  );
}

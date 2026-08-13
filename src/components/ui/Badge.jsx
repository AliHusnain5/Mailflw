function Badge({ children, variant = 'default' }) {
  const base = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium';
  const variants = {
    default: 'bg-indigo-100 text-indigo-800',
    success: 'bg-green-100 text-green-800',
    purple: 'bg-purple-100 text-purple-800',
  };
  return <span className={`${base} ${variants[variant]}`}>{children}</span>;
}

export default Badge;
export function Eyebrow({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${className}`} data-reveal>
      <span aria-hidden className="inline-block h-px w-8 bg-current" />
      {children}
    </p>
  );
}

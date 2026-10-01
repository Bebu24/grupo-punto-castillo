const RADII = [130, 205, 280, 355];

export function SignalArcs({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 420" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="34" strokeLinecap="round">
      {RADII.map((r) => (
        <path key={r} d={`M ${380 - r} 380 A ${r} ${r} 0 0 1 380 ${380 - r}`} />
      ))}
      <circle cx="380" cy="380" r="38" fill="currentColor" stroke="none" />
    </svg>
  );
}

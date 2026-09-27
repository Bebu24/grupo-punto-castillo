type Dot = { x: number; y: number; r: number };

const DOTS: Dot[] = (() => {
  const dots: Dot[] = [];
  const rings = 10;
  for (let k = 0; k < rings; k++) {
    const radius = 210 + k * 28;
    const count = Math.round((2 * Math.PI * radius) / 30);
    for (let j = 0; j < count; j++) {
      const angle = (j / count) * Math.PI * 2 + (k % 2) * (Math.PI / count);
      const radial = Math.sin(((k + 0.5) / rings) * Math.PI);
      const angular = 0.3 + 0.7 * (0.5 + 0.5 * Math.cos(angle - 0.6));
      dots.push({
        x: Number((500 + radius * Math.cos(angle)).toFixed(1)),
        y: Number((500 + radius * Math.sin(angle)).toFixed(1)),
        r: Number((1.1 + 6.4 * radial * angular).toFixed(2)),
      });
    }
  }
  return dots;
})();

export function HalftoneRing({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 1000" aria-hidden="true" className={className}>
      {DOTS.map((dot, i) => (
        <circle key={i} cx={dot.x} cy={dot.y} r={dot.r} fill="currentColor" />
      ))}
    </svg>
  );
}

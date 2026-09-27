type KeyBadgeProps = {
  n: number;
  size?: "sm" | "md" | "lg";
  tone?: "solid" | "inverse";
  className?: string;
};

const SIZES = {
  sm: "size-7 text-[13px]",
  md: "size-9 text-base",
  lg: "size-11 text-lg",
};

const TONES = {
  solid: "bg-brand text-white",
  inverse: "bg-white text-brand",
};

export function KeyBadge({ n, size = "md", tone = "solid", className = "" }: KeyBadgeProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-display font-semibold leading-none transition-colors ${SIZES[size]} ${TONES[tone]} ${className}`}
    >
      {n}
    </span>
  );
}

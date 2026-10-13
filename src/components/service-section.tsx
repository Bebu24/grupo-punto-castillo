import { KeyBadge } from "@/components/key-badge";
import { PhotoGrid } from "@/components/photo-grid";
import { SignalArcs } from "@/components/signal-arcs";
import type { Service } from "@/content/services";

type ServiceSectionProps = {
  service: Service;
  n: number;
  tone: "navy" | "teal";
  reverse?: boolean;
};

const TONES = {
  navy: { section: "bg-forest", intro: "text-white/75", dot: "bg-sage", arcs: "text-sage/[0.1]" },
  teal: { section: "bg-teal", intro: "text-white/85", dot: "bg-white/80", arcs: "text-white/[0.09]" },
};

export function ServiceSection({ service, n, tone, reverse = false }: ServiceSectionProps) {
  const titleId = `${service.slug}-titulo`;
  const colors = TONES[tone];
  // Signal arcs sit in the bottom corner on the text side (top-right on phones), behind the content.
  const arcs = reverse
    ? "-right-10 -top-10 -scale-y-100 lg:-bottom-10 lg:top-auto lg:scale-y-100"
    : "-right-10 -top-10 -scale-y-100 lg:-bottom-10 lg:-left-10 lg:right-auto lg:top-auto lg:-scale-x-100 lg:scale-y-100";
  return (
    <section
      id={service.slug}
      aria-labelledby={titleId}
      data-service
      className={`on-dark relative isolate mx-auto max-w-[1760px] overflow-hidden rounded-[24px] p-5 text-white sm:p-8 md:rounded-[28px] lg:p-12 xl:p-14 ${colors.section}`}
    >
      <SignalArcs className={`pointer-events-none absolute -z-10 w-[22rem] max-w-none md:w-[28rem] lg:w-[32rem] ${arcs} ${colors.arcs}`} />
      <div className="flex items-center gap-4">
        <KeyBadge n={n} size="lg" tone="inverse" />
        <h2
          id={titleId}
          className="font-display text-[1.6rem] font-semibold leading-[1.1] tracking-[-0.02em] md:whitespace-nowrap md:text-[clamp(1.375rem,2.9vw,2.25rem)]"
        >
          {service.name}
        </h2>
      </div>
      <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-center lg:gap-14">
        <div data-service-text className={`lg:col-span-5 ${reverse ? "lg:order-2" : ""}`}>
          {service.intro && <p className={`max-w-[50ch] text-lg leading-relaxed ${colors.intro}`}>{service.intro}</p>}
          {service.groups.map((group, i) => {
            const compact = group.items.every((item) => item.length <= 28);
            return (
              <div key={group.title ?? i} className={i > 0 || service.intro ? "mt-8" : ""}>
                {group.title && (
                  <h3
                    className={
                      group.plainTitle
                        ? "text-pretty text-[17px] font-semibold leading-snug text-white"
                        : "inline-flex text-pretty rounded-2xl bg-white/12 px-3 py-1 text-[14px] font-semibold text-white"
                    }
                  >
                    {group.title}
                  </h3>
                )}
                <ul className={`grid gap-x-8 gap-y-3 ${group.title ? "mt-4" : ""} ${compact ? "sm:grid-cols-2 lg:grid-cols-1" : ""}`}>
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[17px] leading-snug">
                      <span aria-hidden="true" className={`mt-[0.5em] size-1.5 shrink-0 rounded-full ${colors.dot}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <div className={`lg:col-span-7 ${reverse ? "lg:order-1" : ""}`}>
          <PhotoGrid photos={service.photos} label={service.name} />
        </div>
      </div>
    </section>
  );
}

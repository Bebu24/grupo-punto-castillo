import { KeyBadge } from "@/components/key-badge";
import { PhotoMasonry } from "@/components/photo-masonry";
import type { Service } from "@/content/services";

type ServiceSectionProps = {
  service: Service;
  n: number;
  tone: "navy" | "teal";
  reverse?: boolean;
};

const TONES = {
  navy: { section: "bg-forest", intro: "text-white/75", dot: "bg-sage" },
  teal: { section: "bg-teal", intro: "text-white/85", dot: "bg-white/80" },
};

export function ServiceSection({ service, n, tone, reverse = false }: ServiceSectionProps) {
  const titleId = `${service.slug}-titulo`;
  const colors = TONES[tone];
  return (
    <section
      id={service.slug}
      aria-labelledby={titleId}
      className={`on-dark mx-auto max-w-[1760px] rounded-[24px] p-5 text-white sm:p-8 md:rounded-[28px] lg:p-12 xl:p-14 ${colors.section}`}
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className={`lg:col-span-5 ${reverse ? "lg:order-2" : ""}`}>
          <div className="flex items-center gap-4">
            <KeyBadge n={n} size="lg" tone="inverse" />
            <h2 id={titleId} className="font-display text-[1.6rem] font-semibold leading-[1.1] tracking-[-0.02em] md:text-[2.25rem]">
              {service.name}
            </h2>
          </div>
          {service.intro && <p className={`mt-6 max-w-[50ch] text-lg leading-relaxed ${colors.intro}`}>{service.intro}</p>}
          {service.groups.map((group, i) => {
            const compact = group.items.every((item) => item.length <= 28);
            return (
              <div key={group.title ?? i} className="mt-8">
                {group.title && (
                  <h3 className="inline-flex rounded-full bg-white/12 px-3 py-1 text-[14px] font-semibold text-white">{group.title}</h3>
                )}
                <ul className={`grid gap-x-8 gap-y-3 ${group.title ? "mt-4" : ""} ${compact ? "sm:grid-cols-2" : ""}`}>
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
          <PhotoMasonry photos={service.photos} label={service.name} />
        </div>
      </div>
    </section>
  );
}

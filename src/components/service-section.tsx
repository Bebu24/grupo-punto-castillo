import { KeyBadge } from "@/components/key-badge";
import { PhotoMasonry } from "@/components/photo-masonry";
import type { Service } from "@/content/services";

type ServiceSectionProps = {
  service: Service;
  n: number;
  reverse?: boolean;
};

export function ServiceSection({ service, n, reverse = false }: ServiceSectionProps) {
  const titleId = `${service.slug}-titulo`;
  return (
    <section
      id={service.slug}
      aria-labelledby={titleId}
      className="mx-auto max-w-[1760px] rounded-[24px] bg-white p-5 shadow-panel ring-1 ring-black/[0.04] sm:p-8 md:rounded-[28px] lg:p-12 xl:p-14"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className={`lg:col-span-5 ${reverse ? "lg:order-2" : ""}`}>
          <div className="flex items-center gap-4">
            <KeyBadge n={n} size="lg" />
            <h2 id={titleId} className="font-display text-[2.125rem] font-semibold leading-none tracking-[-0.02em] md:text-5xl">
              {service.name}
            </h2>
          </div>
          {service.intro && <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-ink-soft">{service.intro}</p>}
          {service.stats && (
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {service.stats.map((stat) => (
                <div key={stat.value} className="rounded-2xl bg-paper p-5">
                  <p className="font-display text-5xl font-semibold leading-none tracking-[-0.02em] text-brand">{stat.value}</p>
                  <p className="mt-3 text-[15px] leading-snug text-ink-soft">{stat.label}</p>
                </div>
              ))}
            </div>
          )}
          {service.groups.map((group, i) => {
            const compact = group.items.every((item) => item.length <= 28);
            return (
              <div key={group.title ?? i} className="mt-8">
                {group.title && (
                  <h3 className="inline-flex rounded-full bg-brand/10 px-3 py-1 text-[14px] font-semibold text-brand">{group.title}</h3>
                )}
                <ul className={`grid gap-x-8 gap-y-3 ${group.title ? "mt-4" : ""} ${compact ? "sm:grid-cols-2" : ""}`}>
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[17px] leading-snug">
                      <span aria-hidden="true" className="mt-[0.5em] size-1.5 shrink-0 rounded-full bg-brand" />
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

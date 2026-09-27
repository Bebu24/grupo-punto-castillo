import { HalftoneRing } from "@/components/halftone-ring";
import { site, mailto } from "@/content/site";

export function Contact() {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-titulo"
      className="on-dark relative isolate overflow-hidden rounded-t-[28px] bg-forest text-white md:rounded-t-[36px]"
    >
      <HalftoneRing className="pointer-events-none absolute -right-[30rem] -top-48 -z-10 w-[58rem] max-w-none text-sage/15 md:-right-56" />
      <div className="mx-auto max-w-[1760px] px-5 pb-20 pt-20 md:px-10 md:pb-28 md:pt-28 lg:px-14">
        <h2 id="contacto-titulo" className="font-display text-6xl font-semibold leading-[0.95] tracking-[-0.02em] md:text-8xl">
          Contacto
        </h2>
        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-white/70 md:text-xl">
          Escríbenos para solicitar información sobre cualquiera de estos servicios.
        </p>
        <a
          href={mailto}
          className="mt-10 inline-block break-all font-display text-3xl font-semibold text-sage underline decoration-sage/35 decoration-2 underline-offset-[10px] transition-colors hover:decoration-sage sm:text-5xl lg:text-6xl"
        >
          {site.email}
        </a>
      </div>
    </section>
  );
}

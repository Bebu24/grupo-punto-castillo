import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { SignalArcs } from "@/components/signal-arcs";
import { site } from "@/content/site";

const formStyles = {
  label: "text-[15px] font-medium text-white/80",
  field:
    "w-full rounded-2xl bg-white/[0.06] px-5 py-4 text-[17px] text-white outline-none ring-1 ring-inset ring-white/15 transition-shadow focus:ring-2 focus:ring-sage",
  button:
    "rounded-full bg-sage px-8 py-4 text-[17px] font-semibold text-forest transition-colors hover:bg-white disabled:cursor-wait disabled:opacity-60",
  status: "text-[15px] text-white/80",
};

export function Contact() {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-titulo"
      className="on-dark relative isolate overflow-hidden rounded-t-[28px] bg-forest text-white md:rounded-t-[36px]"
    >
      <SignalArcs className="pointer-events-none absolute -right-24 -top-24 -z-10 w-[34rem] max-w-none rotate-180 text-sage/10 md:-right-10 md:-top-10" />
      <div className="mx-auto grid max-w-[1760px] grid-cols-1 gap-12 px-5 pb-20 pt-20 md:px-10 md:pb-28 md:pt-28 lg:grid-cols-12 lg:gap-16 lg:px-14">
        <div className="lg:col-span-5">
          <h2 id="contacto-titulo" className="font-display text-5xl font-semibold leading-none tracking-[-0.02em] md:text-7xl">
            Contacto
          </h2>
          <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-white/70 md:text-xl">
            Escríbenos para solicitar información sobre cualquiera de estos servicios.
          </p>
        </div>
        <div className="lg:col-span-7">
          <ContactForm styles={formStyles} />
              <p className="mt-6 text-[14px] leading-relaxed text-white/60">
                {site.legalName} usa tus datos solo para responder tu solicitud. Consulta el{" "}
                <Link href="/aviso-de-privacidad" target="_blank" rel="noopener" className="font-semibold text-white underline underline-offset-2">
                  Aviso de Privacidad
                </Link>
                .
              </p>
        </div>
      </div>
    </section>
  );
}

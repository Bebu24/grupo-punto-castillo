import Image from "next/image";
import type { CSSProperties } from "react";
import heroFondo from "@/assets/hero-fondo.webp";
import { LeadButton } from "@/components/lead-button";

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

const secondary =
  "rounded-full bg-white/80 px-6 py-3.5 text-[17px] font-semibold text-ink ring-1 ring-inset ring-ink/15 backdrop-blur transition-colors hover:bg-white";

export function Hero() {
  return (
    <section id="inicio" aria-label="Inicio" className="relative isolate overflow-hidden bg-paper">
      <Image
        src={heroFondo}
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        className="-z-20 object-cover object-[50%_35%]"
      />
      <div aria-hidden="true" className="hero-veil absolute inset-0 -z-10" />
      <div className="mx-auto flex min-h-[100svh] max-w-[1200px] flex-col items-center justify-center px-5 pb-24 pt-16 text-center md:px-10">
        <h1 className="rise w-full max-w-[860px]" style={delay(0)}>
          <Image
            src="/logo/logo.svg"
            alt="Grupo Punto Castillo: Conectamos Posibilidades"
            width={3921}
            height={1960}
            loading="eager"
            fetchPriority="high"
            className="h-auto w-full"
          />
        </h1>
        <nav id="inicio-nav" aria-label="Inicio" className="rise mt-12 flex flex-wrap items-center justify-center gap-3" style={delay(0.2)}>
          <a href="#servicios" className={secondary}>
            Servicios
          </a>
          <a href="#contacto" className={secondary}>
            Contacto
          </a>
          <LeadButton className="rounded-full bg-brand px-6 py-3.5 text-[17px] font-semibold text-white shadow-float transition-colors hover:bg-brand-deep">
            Solicitar Asesoría
          </LeadButton>
        </nav>
      </div>
    </section>
  );
}

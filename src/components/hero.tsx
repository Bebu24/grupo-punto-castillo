import Image from "next/image";
import type { CSSProperties } from "react";
import heroFondo from "@/assets/hero-fondo.webp";

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="inicio-titulo" className="relative isolate overflow-hidden bg-paper">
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
      <div className="mx-auto flex min-h-[86svh] max-w-[1120px] flex-col items-center justify-center px-5 pb-28 pt-32 text-center md:px-10 md:pt-36">
        <p
          className="rise flex items-center gap-4 text-[12px] font-semibold uppercase tracking-[0.32em] text-ink/80 sm:text-[14px]"
          style={delay(0)}
        >
          <span aria-hidden="true" className="h-px w-8 bg-ink/40 sm:w-12" />
          Conectamos Posibilidades
          <span aria-hidden="true" className="h-px w-8 bg-ink/40 sm:w-12" />
        </p>
        <h1
          id="inicio-titulo"
          className="rise mt-6 font-display text-[1.6rem] font-semibold leading-[1.18] tracking-[-0.01em] text-ink sm:text-[2.3rem] lg:text-[2.9rem]"
          style={delay(0.1)}
        >
          Aire Acondicionado, Plantas de Fuerza y Sistemas Eléctricos para Sitios Celulares e Infraestructura
        </h1>
        <div className="rise mt-10 flex flex-wrap justify-center gap-3" style={delay(0.22)}>
          <a
            href="#contacto"
            className="rounded-full bg-brand px-6 py-3.5 text-[17px] font-semibold text-white shadow-float transition-colors hover:bg-brand-deep"
          >
            Solicitar Asesoría
          </a>
          <a
            href="#servicios"
            className="rounded-full bg-white/80 px-6 py-3.5 text-[17px] font-semibold text-ink ring-1 ring-inset ring-ink/15 backdrop-blur transition-colors hover:bg-white"
          >
            Ver Servicios
          </a>
        </div>
        <p
          className="rise mt-8 rounded-2xl bg-white/70 sm:rounded-full px-4 py-2 text-[14px] font-medium text-ink ring-1 ring-ink/10 backdrop-blur"
          style={delay(0.32)}
        >
          Personal certificado con DC-3 para trabajo en alturas
        </p>
      </div>
    </section>
  );
}

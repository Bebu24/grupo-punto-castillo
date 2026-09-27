import Image from "next/image";
import type { CSSProperties } from "react";
import torreAscenso from "@/assets/fotos/torre-ascenso.webp";
import radiosMastil from "@/assets/fotos/radios-mastil.webp";
import { HalftoneRing } from "@/components/halftone-ring";
import { mailto } from "@/content/site";

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="inicio-titulo" className="on-dark relative isolate overflow-hidden bg-forest text-white">
      <HalftoneRing className="pointer-events-none absolute -right-[26rem] top-1/2 -z-10 w-[64rem] max-w-none -translate-y-1/2 text-sage/15 md:-right-44" />
      <div className="mx-auto grid max-w-[1760px] items-center gap-12 px-5 pb-16 pt-32 md:min-h-[92svh] md:grid-cols-12 md:gap-10 md:px-10 md:pb-20 md:pt-40 lg:px-14">
        <div className="md:col-span-7">
          <h1
            id="inicio-titulo"
            className="rise font-display text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.02em] sm:text-6xl lg:text-[4.75rem]"
            style={delay(0.05)}
          >
            Instalación y mantenimiento de sitios celulares, sistemas eléctricos e infraestructura
          </h1>
          <p className="rise mt-7 max-w-[42ch] text-lg leading-relaxed text-white/75 md:text-xl" style={delay(0.2)}>
            Grupos de trabajo disponibles para toda la República.
          </p>
          <div className="rise mt-10 flex flex-wrap items-center gap-3" style={delay(0.32)}>
            <a
              href={mailto}
              className="rounded-full bg-sage px-6 py-3.5 text-[17px] font-semibold text-forest transition-colors hover:bg-white"
            >
              Escribir un correo
            </a>
            <a
              href="#servicios"
              className="rounded-full px-6 py-3.5 text-[17px] font-semibold text-white ring-1 ring-inset ring-white/30 transition-colors hover:bg-white/10"
            >
              Ver servicios
            </a>
          </div>
        </div>
        <div className="relative md:col-span-5">
          <div
            className="unveil relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-2xl shadow-black/40 md:aspect-[4/5]"
            style={delay(0.1)}
          >
            <Image
              src={torreAscenso}
              alt="Técnico ascendiendo por una torre de telecomunicaciones roja y blanca"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              loading="eager"
              fetchPriority="high"
              className="object-cover object-[58%_50%]"
            />
            <p className="absolute left-4 top-4 max-w-[calc(100%-2rem)] rounded-2xl bg-black/40 px-4 py-2 text-[14px] font-medium leading-snug text-white backdrop-blur-md sm:rounded-full">
              Personal certificado con DC-3 para trabajo en alturas
            </p>
          </div>
          <div
            className="unveil absolute -bottom-10 -left-14 hidden aspect-square w-[42%] overflow-hidden rounded-[22px] shadow-2xl shadow-black/40 ring-[6px] ring-forest lg:block"
            style={delay(0.35)}
          >
            <Image src={radiosMastil} alt="Radios instalados en mástil al atardecer" fill sizes="18vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { site, mailto } from "@/content/site";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

export function SiteHeader() {
  const solid = useSyncExternalStore(
    subscribe,
    () => window.scrollY > 24,
    () => false,
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4">
      <div
        className={`mx-auto flex h-16 max-w-[1760px] items-center justify-between gap-3 rounded-full pl-5 pr-2 transition-[background-color,box-shadow,color] duration-300 md:h-20 md:pl-8 ${
          solid ? "bg-white/85 text-ink shadow-float ring-1 ring-black/5 backdrop-blur-xl" : "bg-transparent text-white"
        }`}
      >
        <a href="#inicio" className="relative block aspect-[531/134] h-10 shrink-0 md:h-14">
          <Image
            src="/logo/logo-horizontal-blanco.svg"
            alt={site.name}
            fill
            sizes="224px"
            loading="eager"
            className={`transition-opacity duration-300 ${solid ? "opacity-0" : "opacity-100"}`}
          />
          <Image
            src="/logo/logo-horizontal.svg"
            alt=""
            fill
            sizes="224px"
            loading="eager"
            className={`transition-opacity duration-300 ${solid ? "opacity-100" : "opacity-0"}`}
          />
        </a>
        <nav aria-label="Principal" className="flex items-center gap-0.5 text-[15px] font-medium md:gap-1 md:text-base">
          <a href="#servicios" className="rounded-full px-3 py-2 transition-colors hover:bg-current/10">
            Servicios
          </a>
          <a href="#contacto" className="rounded-full px-3 py-2 transition-colors hover:bg-current/10">
            Contacto
          </a>
          <a
            href={mailto}
            className={`ml-2 hidden rounded-full px-5 py-2.5 font-semibold transition-colors md:inline-block ${
              solid ? "bg-brand text-white hover:bg-brand-deep" : "bg-white text-forest hover:bg-sage"
            }`}
          >
            Escribir un correo
          </a>
        </nav>
      </div>
    </header>
  );
}

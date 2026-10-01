"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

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
        className={`mx-auto flex h-16 max-w-[1760px] items-center justify-between gap-3 rounded-full pl-5 pr-2 text-ink transition-[background-color,box-shadow] duration-300 md:h-20 md:pl-8 ${
          solid ? "bg-white/85 shadow-float ring-1 ring-black/5 backdrop-blur-xl" : "bg-white/40 backdrop-blur-sm"
        }`}
      >
        <a href="#inicio" className="shrink-0">
          <Image
            src="/logo/logo-horizontal.svg"
            alt={site.name}
            width={775}
            height={130}
            loading="eager"
            className="h-7 w-auto sm:h-9 md:h-11"
          />
        </a>
        <nav aria-label="Principal" className="flex items-center gap-0.5 text-[15px] font-medium md:gap-1 md:text-base">
          <a href="#servicios" className="rounded-full px-3 py-2 transition-colors hover:bg-ink/5">
            Servicios
          </a>
          <a href="#contacto" className="rounded-full px-3 py-2 transition-colors hover:bg-ink/5">
            Contacto
          </a>
          <a
            href="#contacto"
            className="ml-2 hidden rounded-full bg-brand px-5 py-2.5 font-semibold text-white transition-colors hover:bg-brand-deep md:inline-block"
          >
            Solicitar Asesoría
          </a>
        </nav>
      </div>
    </header>
  );
}

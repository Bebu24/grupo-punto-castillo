"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { LeadButton } from "@/components/lead-button";
import { site } from "@/content/site";

export function SiteHeader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroNav = document.getElementById("inicio-nav");
    if (!heroNav) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting));
    observer.observe(heroNav);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      inert={!visible}
      className={`fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-[transform,opacity] duration-300 md:px-5 md:pt-4 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-[calc(100%+1rem)] opacity-0"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1760px] items-center justify-between gap-3 rounded-full bg-white/85 pl-5 pr-2 text-ink shadow-float ring-1 ring-black/5 backdrop-blur-xl md:h-20 md:pl-8">
        <a href="#inicio" className="shrink-0">
          <Image src="/logo/logo-horizontal.svg" alt={site.name} width={775} height={130} className="h-7 w-auto sm:h-9 md:h-11" />
        </a>
        <nav aria-label="Principal" className="flex items-center gap-0.5 text-[15px] font-medium md:gap-1 md:text-base">
          <a href="#servicios" className="rounded-full px-3 py-2 transition-colors hover:bg-ink/5">
            Servicios
          </a>
          <a href="#contacto" className="rounded-full px-3 py-2 transition-colors hover:bg-ink/5">
            Contacto
          </a>
          <LeadButton className="ml-2 hidden rounded-full bg-brand px-5 py-2.5 font-semibold text-white transition-colors hover:bg-brand-deep md:inline-block">
            Solicitar Asesoría
          </LeadButton>
        </nav>
      </div>
    </header>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LeadButton } from "@/components/lead-button";
import { coverage, site } from "@/content/site";

const hoverable = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export function SiteHeader() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const heroNav = document.getElementById("inicio-nav");
    if (!heroNav) return;
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      setVisible(!entry.isIntersecting);
      if (entry.isIntersecting) setOpen(false);
    });
    observer.observe(heroNav);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header
      inert={!visible}
      className={`fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-[transform,opacity] duration-300 md:px-5 md:pt-4 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-[calc(100%+1rem)] opacity-0"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1760px] items-center justify-between gap-2 rounded-full bg-white/85 pl-4 pr-1.5 text-ink shadow-float ring-1 ring-black/5 backdrop-blur-xl sm:gap-3 sm:pl-5 sm:pr-2 md:h-20 md:pl-8">
        <a href="#inicio" className="shrink-0">
          <Image src="/logo/logo-horizontal.svg" alt={site.name} width={775} height={130} className="h-5 w-auto min-[380px]:h-6 sm:h-9 md:h-11" />
        </a>
        <nav aria-label="Principal" className="flex items-center gap-0 text-[14px] font-medium sm:gap-0.5 sm:text-[15px] md:gap-1 md:text-base">
          <a href="#servicios" className="whitespace-nowrap rounded-full px-2 py-2 transition-colors hover:bg-ink/5 max-[340px]:hidden min-[380px]:px-2.5 sm:px-3">
            Servicios
          </a>
          <div
            ref={menuRef}
            className="relative"
            onMouseEnter={() => hoverable() && setOpen(true)}
            onMouseLeave={() => hoverable() && setOpen(false)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
            }}
          >
            <button
              type="button"
              aria-expanded={open}
              aria-controls="cobertura-lista"
              onClick={(event) => setOpen((value) => (event.detail === 0 || !hoverable() ? !value : true))}
              className={`flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full px-2 py-2 transition-colors hover:bg-ink/5 min-[380px]:px-2.5 sm:px-3 ${open ? "bg-ink/5" : ""}`}
            >
              Cobertura
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            {open && (
              <div className="absolute right-0 top-full pt-2 md:left-1/2 md:right-auto md:-translate-x-1/2">
                <ul
                  id="cobertura-lista"
                  aria-label="Cobertura"
                  className="min-w-[220px] rounded-2xl bg-white p-2 text-[15px] shadow-float ring-1 ring-black/5"
                >
                  {coverage.map((place) => (
                    <li key={place} className="flex items-center gap-3 rounded-xl px-3 py-2.5 whitespace-nowrap">
                      <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-brand" />
                      {place}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <LeadButton className="ml-2 hidden whitespace-nowrap rounded-full bg-brand px-5 py-2.5 font-semibold text-white transition-colors hover:bg-brand-deep md:inline-block">
            Solicitar Asesoría
          </LeadButton>
        </nav>
      </div>
    </header>
  );
}

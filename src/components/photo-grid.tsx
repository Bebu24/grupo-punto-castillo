"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import type { Photo } from "@/content/services";
import { justify, type Layout } from "@/lib/justify";

const arrow = "M15 18l-6-6 6-6";
const SIDE_BY_SIDE = "(min-width: 1024px)";

export function PhotoGrid({ photos, label }: { photos: Photo[]; label: string }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const lenis = useLenis();
  const aspects = useMemo(() => photos.map((photo) => photo.src.width / photo.src.height), [photos]);
  const [layout, setLayout] = useState<Layout>(() => justify(aspects, { width: 700, gap: 12, target: null, ideal: 210, min: 120, max: 500 }));
  const current = photos[index];

  // Pick the rows from the real width; next to text, aim for the text's height so neither side leaves a gap.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const text = grid.closest("[data-service]")?.querySelector<HTMLElement>("[data-service-text]") ?? null;
    const media = window.matchMedia(SIDE_BY_SIDE);
    let frame = 0;
    const update = () => {
      frame = 0;
      const width = grid.clientWidth;
      const gap = parseFloat(getComputedStyle(grid).rowGap) || 12;
      const side = media.matches && text !== null;
      const next = justify(aspects, {
        width,
        gap,
        target: side && text ? text.offsetHeight : null,
        ideal: side ? 220 : Math.max(120, width * 0.42),
        min: side ? 120 : 90,
        max: width * 0.72,
      });
      setLayout((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(grid);
    if (text) observer.observe(text);
    media.addEventListener("change", schedule);
    schedule();
    return () => {
      observer.disconnect();
      media.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, [aspects]);

  function open(i: number) {
    setIndex(i);
    dialogRef.current?.showModal();
    lenis?.stop();
  }

  function step(delta: number) {
    setIndex((value) => (value + delta + photos.length) % photos.length);
  }

  return (
    <>
      <div ref={gridRef} className="flex flex-col gap-2.5 md:gap-3">
        {layout.rows.map((row, r) => (
          <div
            key={row.join("-")}
            className="flex items-stretch gap-2.5 md:gap-3"
            style={layout.heights ? { height: `${layout.heights[r]}px` } : undefined}
          >
            {row.map((i) => {
              const photo = photos[i];
              return (
                <button
                  key={photo.src.src}
                  type="button"
                  onClick={() => open(i)}
                  aria-label={`Ampliar foto: ${photo.alt}`}
                  style={
                    layout.heights
                      ? { flex: `${aspects[i]} 1 0%` }
                      : { flex: `${aspects[i]} 1 0%`, aspectRatio: `${photo.src.width} / ${photo.src.height}`, alignSelf: "flex-start" }
                  }
                  className="group relative min-w-0 overflow-hidden rounded-xl bg-white/10 md:rounded-2xl"
                >
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 30vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                    </svg>
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <dialog
        ref={dialogRef}
        aria-label={`Fotos: ${label}`}
        onClose={() => lenis?.start()}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="m-auto w-[min(94vw,1200px)] max-w-none overflow-visible bg-transparent p-0 text-white backdrop:bg-black/85 backdrop:backdrop-blur-sm"
      >
        <figure>
          <Image src={current.src} alt={current.alt} sizes="94vw" className="mx-auto h-auto max-h-[76vh] w-auto rounded-2xl object-contain" />
          <figcaption className="mt-4 flex items-center justify-between gap-4 px-1 text-[15px] text-white/80">
            <span>{current.alt}</span>
            <span className="shrink-0 tabular-nums">
              {index + 1} / {photos.length}
            </span>
          </figcaption>
        </figure>
        <div className="mt-5 flex justify-center gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Foto anterior"
            className="grid size-12 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={arrow} />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="rounded-full bg-white px-6 text-[15px] font-semibold text-forest transition-colors hover:bg-sage"
          >
            Cerrar
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Foto siguiente"
            className="grid size-12 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
          >
            <svg viewBox="0 0 24 24" className="size-5 rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={arrow} />
            </svg>
          </button>
        </div>
      </dialog>
    </>
  );
}

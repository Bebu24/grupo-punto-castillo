"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useLenis } from "lenis/react";
import type { Photo } from "@/content/services";

const LAYOUTS: Record<number, string[]> = {
  3: ["md:col-span-4 md:row-span-2", "md:col-span-2", "md:col-span-2"],
  4: ["md:col-span-4 md:row-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-6 md:row-span-2"],
  5: ["md:col-span-4 md:row-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-3 md:row-span-2", "md:col-span-3 md:row-span-2"],
  6: ["md:col-span-4 md:row-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-2"],
  7: [
    "md:col-span-4 md:row-span-2",
    "md:col-span-2",
    "md:col-span-2",
    "md:col-span-2",
    "md:col-span-2",
    "md:col-span-2",
    "md:col-span-6 md:row-span-2",
  ],
};

type PhotoBentoProps = {
  photos: Photo[];
  label: string;
};

export function PhotoBento({ photos, label }: PhotoBentoProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const lenis = useLenis();
  const layout = LAYOUTS[photos.length] ?? [];
  const lastWide = (photos.length - 1) % 2 === 1;
  const current = photos[index];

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
      <div className="grid grid-cols-2 gap-2.5 md:auto-rows-[clamp(104px,9.5vw,180px)] md:grid-cols-6 md:gap-3">
        {photos.map((photo, i) => {
          const mobileWide = i === 0 || (lastWide && i === photos.length - 1);
          return (
            <button
              key={photo.src.src}
              type="button"
              onClick={() => open(i)}
              aria-label={`Ampliar foto: ${photo.alt}`}
              className={`group relative overflow-hidden rounded-2xl bg-concrete ${
                mobileWide ? "col-span-2 aspect-[16/10]" : "aspect-[4/3]"
              } md:aspect-auto ${layout[i] ?? "md:col-span-2"}`}
            >
              <Image
                src={photo.src}
                alt=""
                fill
                sizes={i === 0 ? "(min-width: 1024px) 38vw, 100vw" : "(min-width: 1024px) 19vw, 50vw"}
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                style={photo.position ? { objectPosition: photo.position } : undefined}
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
          <Image
            src={current.src}
            alt={current.alt}
            sizes="94vw"
            className="mx-auto h-auto max-h-[76vh] w-auto rounded-2xl object-contain"
          />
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
              <path d="M15 18l-6-6 6-6" />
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
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </dialog>
    </>
  );
}

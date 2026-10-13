"use client";

import { useEffect, useRef, useState } from "react";
import { KeyBadge } from "@/components/key-badge";

type Entry = { slug: string; name: string; n: number };

type Balloon = { slug: string; x: number; y: number; tx: number; ty: number };

const R = 15;

const BALLOONS: Balloon[] = [
  { slug: "obra-civil", x: 100, y: 372, tx: 192, ty: 436 },
  { slug: "mantenimiento-de-torre-y-sistema-de-tierras", x: 205, y: 262, tx: 292, ty: 330 },
  { slug: "trabajo-en-torre", x: 452, y: 88, tx: 370, ty: 139 },
  { slug: "sitio-celular", x: 505, y: 318, tx: 478, ty: 446 },
  { slug: "plantas-de-fuerza", x: 690, y: 300, tx: 673, ty: 447 },
  { slug: "aire-acondicionado", x: 840, y: 360, tx: 792, ty: 418 },
  { slug: "sistemas-electricos-y-subestaciones", x: 985, y: 400, tx: 905, ty: 446 },
  { slug: "sistemas-electricos-y-subestaciones", x: 1030, y: 262, tx: 1121, ty: 252 },
  { slug: "mantenimiento-de-torre-y-sistema-de-tierras", x: 520, y: 600, tx: 556, ty: 564 },
];

const STRUCTURE = [
  "M0 500 H1200",
  "M30 430 V500 M90 430 V500 M150 430 V500 M30 432 H150",
  "M158 408 V500 M232 408 V500",
  "M162 420 H228 V500 H162 Z",
  "M320 110 L270 500",
  "M360 110 L410 500",
  "M311 180 H369 M300.8 260 H379.2 M289.2 350 H390.8 M277.7 440 H402.3",
  "M320 110 L369 180 M360 110 L311 180",
  "M311 180 L379.2 260 M369 180 L300.8 260",
  "M300.8 260 L390.8 350 M379.2 260 L289.2 350",
  "M289.2 350 L402.3 440 M390.8 350 L277.7 440",
  "M277.7 440 L410 500 M402.3 440 L270 500",
  "M292 118 H388 M292 160 H388",
  "M340 80 V34 M335 42 L340 30 L345 42",
  "M296 86 h12 v84 h-12 Z",
  "M334 80 h12 v84 h-12 Z",
  "M372 86 h12 v84 h-12 Z",
  "M376 232 H392",
  "M392 214 h18 v36 h-18 Z M410 214 C419 214 419 250 410 250",
  "M337 170 V400 M343 170 V400",
  "M340 400 H560 M340 408 H560 M520 408 V500",
  "M440 440 h48 v60 h-48 Z M464 440 V500",
  "M548 356 H772 V366 H548 Z",
  "M560 366 V500 M760 366 V500",
  "M580 420 h34 v80 h-34 Z",
  "M636 390 h110 v94 h-110 Z",
  "M760 404 h40 v48 h-40 Z",
  "M766 428 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0",
  "M840 440 h110 v60 h-110 Z",
  "M940 440 V416 M933 416 H949",
  "M990 430 V500 M1050 430 V500 M990 432 H1050",
  "M1106 150 L1102 500 M1114 150 L1118 500",
  "M1066 172 H1154 V178 H1066 Z",
  "M1122 222 h30 v58 h-30 Z M1119 222 H1155 M1114 250 H1122",
  "M1040 160 H1200",
];

const BATTERIES = [410, 440, 470]
  .flatMap((y) => [650, 666, 682].map((x) => `M${x} ${y} h13 v14 h-13 Z`))
  .join(" ");

const DETAIL = [
  "M176 420 V500 M190 420 V500 M204 420 V500 M218 420 V500",
  "M310 128 h14 v22 h-14 Z M356 128 h14 v22 h-14 Z",
  "M446 452 h12 M446 458 h12 M446 464 h12 M470 466 v10",
  "M646 398 V484 M702 398 V484 M646 424 H702 M646 454 H702",
  BATTERIES,
  "M710 398 h30 v86 h-30 Z M714 410 h22 M714 420 h22 M714 430 h22 M716 446 h18 v10 h-18 Z",
  "M606 460 h4",
  "M780 416 V440 M768 428 H792",
  "M852 454 h40 M852 462 h40 M852 470 h40 M852 478 h40 M904 452 h30 v22 h-30 Z",
  "M1074 172 V162 M1110 172 V162 M1146 172 V162 M1130 222 V212 M1144 222 V212 M1130 212 L1110 162",
  "M1096 300 V500",
];

const UNDERGROUND = [
  "M1096 500 V530 H760 V500",
  "M250 560 H800",
  "M270 500 V560 M410 500 V560 M560 500 V560 M760 500 V560",
];

const RODS = "M270 560 V596 M410 560 V596 M560 560 V596 M760 560 V596";

const SOIL = [
  { y: 503, h: 27, r: 1.7 },
  { y: 530, h: 30, r: 1.3 },
  { y: 560, h: 30, r: 0.95 },
  { y: 590, h: 30, r: 0.6 },
];

function leaderPath({ x, y, tx, ty }: Balloon) {
  const dx = tx - x;
  const dy = ty - y;
  const length = Math.hypot(dx, dy);
  return `M${(x + (dx / length) * R).toFixed(1)} ${(y + (dy / length) * R).toFixed(1)} L${tx} ${ty}`;
}

export function SiteDiagram({ entries }: { entries: Entry[] }) {
  const [active, setActive] = useState<string | null>(null);
  const drawingRef = useRef<HTMLDivElement>(null);
  const numberOf = (slug: string) => entries.find((entry) => entry.slug === slug)?.n;

  useEffect(() => {
    const el = drawingRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.state = "waiting";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.dataset.state = "drawing";
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="servicios"
      aria-labelledby="servicios-titulo"
      className="mx-auto max-w-[1760px] overflow-hidden rounded-[24px] bg-white shadow-panel ring-1 ring-black/[0.04] md:rounded-[28px]"
    >
      <div className="grid-paper px-5 py-10 sm:px-8 md:py-12 lg:px-12 xl:px-14">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 id="servicios-titulo" className="font-display text-4xl font-semibold leading-none tracking-[-0.02em] md:text-5xl">
            Servicios
          </h2>
          <p className="max-w-[46ch] text-[15px] leading-relaxed text-ink-soft md:text-right">
            <span className="block">Vista frontal de un sitio celular.</span>
            <span className="block">
              Para más detalle, da click sobre el número.
              <span className="md:hidden"> Desliza para ver el dibujo completo.</span>
            </span>
          </p>
        </div>
        <div className="mt-8 grid grid-cols-1 items-center gap-8 md:mt-10 xl:grid-cols-12 xl:gap-10">
          <div
            className="-mx-5 overflow-x-auto px-5 sm:-mx-8 sm:px-8 md:mx-0 md:overflow-visible md:px-0 xl:col-span-8"
            data-lenis-prevent-horizontal
          >
            <div ref={drawingRef} className="drawing min-w-[720px] md:min-w-0">
              <svg viewBox="0 0 1200 620" className="block h-auto w-full" aria-hidden="true">
              <defs>
                {SOIL.map((band, i) => (
                  <pattern key={i} id={`gpc-soil-${i}`} width="9" height="9" patternUnits="userSpaceOnUse">
                    <circle cx="4.5" cy="4.5" r={band.r} />
                  </pattern>
                ))}
                <pattern id="gpc-mesh" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <path d="M0 0 V10 M0 0 H10" />
                </pattern>
              </defs>
              <g className="fade soil">
                {SOIL.map((band, i) => (
                  <rect key={i} x="0" y={band.y} width="1200" height={band.h} fill={`url(#gpc-soil-${i})`} />
                ))}
              </g>
              <g className="fade mesh">
                <rect x="30" y="432" width="120" height="68" fill="url(#gpc-mesh)" />
                <rect x="990" y="432" width="60" height="68" fill="url(#gpc-mesh)" />
              </g>
              <g>
                {STRUCTURE.map((d, i) => (
                  <path key={i} d={d} pathLength={1} className="line" />
                ))}
                {DETAIL.map((d, i) => (
                  <path key={i} d={d} pathLength={1} className="line detail" />
                ))}
              </g>
              <g className="fade">
                {UNDERGROUND.map((d, i) => (
                  <path key={i} d={d} className="underground" />
                ))}
                <path d={RODS} className="rod" />
              </g>
              {BALLOONS.map((balloon, i) => {
                const n = numberOf(balloon.slug);
                if (!n) return null;
                return (
                  <a
                    key={`${balloon.slug}-${i}`}
                    href={`#${balloon.slug}`}
                    tabIndex={-1}
                    onMouseEnter={() => setActive(balloon.slug)}
                    onMouseLeave={() => setActive(null)}
                  >
                    <g className="fade" style={{ animationDelay: `${1.2 + i * 0.06}s` }}>
                      <path d={leaderPath(balloon)} className="leader" />
                      <circle cx={balloon.tx} cy={balloon.ty} r={3} className="leader-dot" />
                      <g className="balloon" data-active={active === balloon.slug}>
                        <circle cx={balloon.x} cy={balloon.y} r={R} />
                        <text x={balloon.x} y={balloon.y} dy="0.36em" textAnchor="middle">
                          {n}
                        </text>
                      </g>
                    </g>
                  </a>
                );
              })}
            </svg>
            </div>
          </div>
          <ul className="flex flex-wrap gap-2 xl:col-span-4 xl:flex-col xl:items-start xl:gap-2.5">
            {entries.map((entry) => {
              const on = active === entry.slug;
              return (
                <li key={entry.slug}>
                  <a
                    href={`#${entry.slug}`}
                    className={`inline-flex items-center gap-2.5 whitespace-nowrap rounded-full py-1.5 pl-1.5 pr-4 text-[14px] font-medium transition-colors sm:text-[15px] ${
                      on ? "bg-brand text-white" : "bg-paper text-ink hover:bg-concrete"
                    }`}
                    onMouseEnter={() => setActive(entry.slug)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(entry.slug)}
                    onBlur={() => setActive(null)}
                  >
                    <KeyBadge n={entry.n} size="sm" tone={on ? "inverse" : "solid"} />
                    {entry.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

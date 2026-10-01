import Image from "next/image";
import { mexicoMap } from "@/content/mexico-map";

const LABELS: Record<string, { dx: number; dy: number; anchor: "start" | "end" }> = {
  Tampico: { dx: 26, dy: 10, anchor: "start" },
  Monterrey: { dx: -20, dy: 10, anchor: "end" },
  "Ciudad de México": { dx: -20, dy: 10, anchor: "end" },
  Cancún: { dx: 14, dy: 48, anchor: "end" },
};

const panel = "rounded-[24px] bg-white p-5 shadow-panel ring-1 ring-black/[0.04] sm:p-8 md:rounded-[28px] lg:p-12";

export function Presence() {
  const [x, y, w, h] = mexicoMap.viewBox;
  return (
    <div className="mx-auto grid max-w-[1760px] grid-cols-1 gap-3 md:gap-5 xl:grid-cols-12">
      <section id="presencia" aria-labelledby="presencia-titulo" className={`${panel} xl:col-span-8`}>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 id="presencia-titulo" className="font-display text-[1.6rem] font-semibold leading-[1.1] tracking-[-0.02em] md:text-[2.25rem]">
              Presencia
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              Nuestra base principal está en Tampico, Tamaulipas, y la operación se concentra en el norte del país.
            </p>
          </div>
          <div className="lg:col-span-8">
            <svg
              viewBox={`${x} ${y} ${w} ${h}`}
              role="img"
              aria-label="Mapa de México con Tampico, Monterrey, Ciudad de México y Cancún"
              className="map block h-auto w-full"
            >
              <defs>
                <pattern id="gpc-map-north" width="12" height="12" patternUnits="userSpaceOnUse" className="map-north">
                  <circle cx="6" cy="6" r="2.6" />
                </pattern>
                <pattern id="gpc-map-south" width="12" height="12" patternUnits="userSpaceOnUse" className="map-south">
                  <circle cx="6" cy="6" r="1.3" />
                </pattern>
                <clipPath id="gpc-map-clip">
                  <path d={mexicoMap.d} />
                </clipPath>
              </defs>
              <g clipPath="url(#gpc-map-clip)">
                <rect x={x} y={y} width={w} height={mexicoMap.northY - y} fill="url(#gpc-map-north)" />
                <rect x={x} y={mexicoMap.northY} width={w} height={h - mexicoMap.northY} fill="url(#gpc-map-south)" />
              </g>
              <path d={mexicoMap.d} className="map-outline" />
              {Object.entries(mexicoMap.cities).map(([name, [cx, cy]]) => {
                const main = name === "Tampico";
                const label = LABELS[name];
                return (
                  <g key={name}>
                    {main && <circle cx={cx} cy={cy} r="24" className="map-ring" />}
                    <circle cx={cx} cy={cy} r={main ? 12 : 9} className="map-city" />
                    <text x={cx + label.dx} y={cy + label.dy} textAnchor={label.anchor} className={main ? "map-label map-label-main" : "map-label"}>
                      {name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </section>
      <section id="clientes" aria-labelledby="clientes-titulo" className={`${panel} flex flex-col xl:col-span-4`}>
        <h2 id="clientes-titulo" className="font-display text-[1.6rem] font-semibold leading-[1.1] tracking-[-0.02em] md:text-[2.25rem]">
          Clientes
        </h2>
        <div className="mt-8 flex flex-1 items-center">
          <Image src="/clientes/telcel.svg" alt="Telcel" width={1818} height={821} className="h-auto w-full max-w-[300px]" />
        </div>
      </section>
    </div>
  );
}

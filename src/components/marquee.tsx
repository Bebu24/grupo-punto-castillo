import { CountUp } from "@/components/count-up";

type Item = {
  text: string;
  count?: { value: number; prefix?: string };
};

const ITEMS: Item[] = [
  { count: { value: 15 }, text: "Años de Experiencia" },
  { text: "Continuidad Operativa" },
  { text: "Cobertura Nacional" },
  { text: "Soluciones llave en mano desde la ingeniería hasta la puesta en marcha con el proveedor final" },
  { count: { value: 120, prefix: "+" }, text: "Subestaciones Instaladas Tipo Poste" },
  { count: { value: 150, prefix: "+" }, text: "Proyectos de Ingeniería Realizados" },
];

function Group({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {ITEMS.map((item) => (
        <li key={item.text} className="flex shrink-0 items-center gap-10 pr-10 md:gap-14 md:pr-14">
          <span className="whitespace-nowrap font-display text-xl font-semibold tracking-[-0.01em] md:text-2xl">
            {item.count && (
              <>
                <CountUp value={item.count.value} prefix={item.count.prefix} />{" "}
              </>
            )}
            {item.text}
          </span>
          <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-sage" />
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  return (
    <section aria-label="Trayectoria" className="marquee-strip relative overflow-hidden bg-brand py-5 text-white md:py-6">
      <div className="marquee flex w-max">
        <Group />
        <Group hidden />
      </div>
    </section>
  );
}

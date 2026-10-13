import Image from "next/image";

export function Clients() {
  return (
    <section
      id="clientes"
      aria-labelledby="clientes-titulo"
      className="mx-auto flex max-w-[1760px] flex-col items-center gap-4 rounded-[24px] bg-white px-5 py-8 text-center shadow-panel ring-1 ring-black/[0.04] sm:px-8 md:rounded-[28px] md:gap-5 md:py-10 lg:px-12 xl:px-14"
    >
      <h2 id="clientes-titulo" className="font-display text-[14px] font-semibold tracking-[0.01em] text-ink-soft md:text-[15px]">
        Clientes
      </h2>
      <Image src="/clientes/telcel.svg" alt="Telcel" width={1397} height={421} className="h-10 w-auto md:h-12" />
    </section>
  );
}

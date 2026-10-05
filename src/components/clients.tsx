import Image from "next/image";

export function Clients() {
  return (
    <section
      id="clientes"
      aria-labelledby="clientes-titulo"
      className="mx-auto flex max-w-[1760px] flex-col items-start gap-5 rounded-[24px] bg-white px-5 py-7 shadow-panel ring-1 ring-black/[0.04] sm:flex-row sm:items-center sm:gap-10 sm:px-8 md:rounded-[28px] lg:px-12 xl:px-14"
    >
      <h2 id="clientes-titulo" className="font-display text-[1.35rem] font-semibold tracking-[-0.01em] md:text-[1.6rem]">
        Clientes
      </h2>
      <span aria-hidden="true" className="hidden h-12 w-px bg-rule sm:block" />
      <Image src="/clientes/telcel-marino.svg" alt="Telcel" width={1397} height={421} className="h-9 w-auto md:h-11" />
    </section>
  );
}

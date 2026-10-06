import Link from "next/link";
import Image from "next/image";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="on-dark rounded-t-[28px] bg-forest text-white/70 md:rounded-t-[36px]">
      <div className="mx-auto grid max-w-[1760px] grid-cols-1 items-center justify-items-center gap-8 px-5 py-12 text-center md:grid-cols-3 md:justify-items-stretch md:px-10 md:py-14 md:text-left lg:px-14">
        <div className="flex flex-col items-center gap-4 md:items-start">
          <Image src="/logo/logo-horizontal-blanco.svg" alt={site.name} width={775} height={130} className="h-10 w-auto" />
          <p className="max-w-[46ch] text-[14px] leading-relaxed">
            Base principal en Tampico, Tamaulipas. Presencia en Ciudad de México, Monterrey y Cancún, con operación principalmente en el
            norte del país.
          </p>
        </div>
        <Link
          href="/aviso-de-privacidad"
          className="text-[15px] font-medium text-white transition-colors hover:text-sage md:justify-self-center"
        >
          Aviso de Privacidad
        </Link>
        <p className="text-[14px] leading-relaxed md:text-right">{site.legalName}</p>
      </div>
    </footer>
  );
}

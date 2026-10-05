import Link from "next/link";
import Image from "next/image";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-forest text-white/70">
      <div className="mx-auto max-w-[1760px] px-5 md:px-10 lg:px-14">
        <div className="flex flex-col gap-8 border-t border-white/10 py-10 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-4">
            <Image src="/logo/logo-horizontal-blanco.svg" alt={site.name} width={775} height={130} className="h-10 w-auto self-start" />
            <p className="max-w-[46ch] text-[14px] leading-relaxed">
              Base principal en Tampico, Tamaulipas. Presencia en Ciudad de México, Monterrey y Cancún, con operación principalmente en
              el norte del país.
            </p>
          </div>
          <nav aria-label="Pie de página" className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium text-white">
            <a href="#servicios" className="transition-colors hover:text-sage">
              Servicios
            </a>
            <a href="#contacto" className="transition-colors hover:text-sage">
              Contacto
            </a>
            <Link href="/aviso-de-privacidad" className="transition-colors hover:text-sage">
              Aviso de Privacidad
            </Link>
          </nav>
          <p className="text-[14px] leading-relaxed md:text-right">{site.legalName}</p>
        </div>
      </div>
    </footer>
  );
}

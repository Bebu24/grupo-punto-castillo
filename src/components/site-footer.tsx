import Image from "next/image";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-forest text-white/70">
      <div className="mx-auto max-w-[1760px] px-5 md:px-10 lg:px-14">
        <div className="flex flex-col gap-8 border-t border-white/10 py-10 md:flex-row md:items-center md:justify-between">
          <Image src="/logo/logo-horizontal-blanco.svg" alt={site.name} width={531} height={134} className="h-10 w-auto self-start md:self-auto" />
          <nav aria-label="Pie de página" className="flex gap-6 text-[15px] font-medium text-white">
            <a href="#servicios" className="transition-colors hover:text-sage">
              Servicios
            </a>
            <a href="#contacto" className="transition-colors hover:text-sage">
              Contacto
            </a>
          </nav>
          <div className="text-[14px] leading-relaxed md:text-right">
            <p>{site.legalName}</p>
            <p>R.F.C. {site.rfc}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

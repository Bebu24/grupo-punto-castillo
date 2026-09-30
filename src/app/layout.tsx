import type { Metadata, Viewport } from "next";
import { barlow, barlowSemiCondensed } from "@/lib/fonts";
import { SmoothScroll } from "@/components/smooth-scroll";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  title: `${site.name} | Aire acondicionado, plantas de fuerza y sistemas eléctricos en Tampico`,
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#1b2807",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-MX" className={`${barlow.variable} ${barlowSemiCondensed.variable} antialiased`}>
      <body className="bg-paper font-sans text-ink">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[3px] focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          Saltar al contenido
        </a>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}

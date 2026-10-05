import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Clients } from "@/components/clients";
import { SiteDiagram } from "@/components/site-diagram";
import { ServiceSection } from "@/components/service-section";
import { Contact } from "@/components/contact";
import { SiteFooter } from "@/components/site-footer";
import { LeadDrawer } from "@/components/lead-drawer";
import { leadStyles } from "@/components/lead-theme";
import { site } from "@/content/site";
import { services } from "@/content/services";

export default function Home() {
  const entries = services.map((service, i) => ({ slug: service.slug, name: service.name, n: i + 1 }));
  return (
    <>
      <SiteHeader />
      <main id="contenido">
        <Hero />
        <Marquee />
        <div className="space-y-3 px-3 py-3 md:space-y-5 md:px-5 md:py-5">
          <Clients />
          <SiteDiagram entries={entries} />
          {services.map((service, i) => (
            <ServiceSection key={service.slug} service={service} n={i + 1} reverse={i % 2 === 1} />
          ))}
        </div>
        <Contact />
      </main>
      <SiteFooter />
      <LeadDrawer styles={leadStyles} company={site.legalName} />
    </>
  );
}

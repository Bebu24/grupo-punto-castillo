import type { Metadata } from "next";
import { PrivacyNotice } from "@/components/privacy-notice";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Aviso de Privacidad | ${site.name}`,
};

export default function AvisoDePrivacidad() {
  return (
    <PrivacyNotice
      company={{ legalName: site.legalName, domicilio: site.domicilio, email: site.privacyEmail }}
      related={["Grupo MyNetics, S.A. de C.V.", "Aristelecom, S.A. de C.V."]}
      classes={{
        back: "text-[15px] font-semibold text-brand hover:underline",
        title: "font-display text-3xl font-semibold tracking-[-0.02em] text-ink md:text-4xl",
        meta: "text-[15px] text-ink-soft",
        h2: "font-display text-xl font-semibold text-ink",
        p: "text-[17px] leading-relaxed text-ink-soft",
        link: "font-semibold text-brand underline underline-offset-4",
      }}
    />
  );
}

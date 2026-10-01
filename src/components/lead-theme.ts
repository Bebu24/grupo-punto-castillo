import type { LeadStyles } from "@/components/lead-drawer";

export const leadStyles: LeadStyles = {
  panel: "bg-white text-ink",
  header: "bg-forest text-white",
  title: "font-display text-2xl font-semibold tracking-[-0.01em]",
  subtitle: "mt-2 text-[15px] text-white/75",
  close: "grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20",
  label: "text-[15px] font-medium text-ink",
  field:
    "w-full rounded-2xl bg-paper px-4 py-3.5 text-[17px] text-ink outline-none ring-1 ring-inset ring-rule transition-shadow focus:ring-2 focus:ring-brand",
  group: "rounded-2xl bg-paper text-ink ring-1 ring-inset ring-rule transition-shadow focus-within:ring-2 focus-within:ring-brand",
  prefix: "text-[17px] text-ink-soft",
  button:
    "w-full rounded-full bg-brand px-7 py-4 text-[17px] font-semibold text-white transition-colors hover:bg-brand-deep disabled:cursor-wait disabled:opacity-60",
  status: "text-[15px] text-ink-soft",
};

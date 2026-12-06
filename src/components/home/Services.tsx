import home from "@content/home.json";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { trackLink } from "@/lib/analytics";
import { site } from "@/lib/site";

export function Services() {
  const { title, items, cta } = home.services;

  return (
    <section aria-labelledby="services-title" className="flex flex-col gap-7 pt-(--section-gap)">
      <SectionHeader id="services-title" title={title} />
      <ul className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
        {items.map(([name, line]) => (
          <li key={name} className="flex flex-col gap-2 rounded-[22px] border border-line bg-card p-5 sm:max-lg:last:col-span-2">
            <h3 className="text-lg leading-[1.25] font-extrabold tracking-[-0.02em] font-stretch-[108%]">{name}</h3>
            <p className="text-[15px] leading-normal text-ink-2">{line}</p>
          </li>
        ))}
      </ul>
      <a
        href={site.links.bookCall}
        {...trackLink(site.links.bookCall)}
        target="_blank"
        rel="noopener"
        className="self-start font-bold text-blue-text underline underline-offset-4"
      >
        {cta}
      </a>
    </section>
  );
}

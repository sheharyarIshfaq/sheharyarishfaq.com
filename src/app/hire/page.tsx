import home from "@content/home.json";
import pages from "@content/pages.json";
import type { ReactNode } from "react";
import { Contact } from "@/components/home/Contact";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { isAvailable } from "@/lib/files";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

const { title, description, remote, internship, contactText } = pages.hire;

export const metadata = pageMetadata({ title, description, path: "/hire" });

type OptionProps = {
  id: string;
  title: string;
  text?: string;
  facts: string[][];
  children: ReactNode;
};

function Option({ id, title, text, facts, children }: OptionProps) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-5">
      <h2 id={id} className="text-[32px] leading-[1.02] md:text-[46px]">
        {title}
      </h2>
      {text && <p className="max-w-[68ch] text-[17px] leading-[1.65] md:text-[19px]">{text}</p>}
      <dl className="grid gap-x-8 border-b border-line sm:grid-cols-2 lg:grid-cols-4">
        {facts.map(([term, value]) => (
          <div key={term} className="border-t border-line py-4">
            <dt className="text-[13px] text-ink-2">{term}</dt>
            <dd className="pt-0.5 text-[17px] font-bold">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap gap-3 pt-3">{children}</div>
    </section>
  );
}

export default function HirePage() {
  const cv = home.hero.ctaSecondary;
  const profiles = [
    ["Upwork", site.links.upwork],
    ["Fiverr", site.links.fiverr],
  ];

  return (
    <main id="main" className="container-page">
      <PageHeader title={title}>
        <p>{home.hero.summary}</p>
      </PageHeader>

      <div className="flex flex-col gap-16 md:gap-20">
        <Option id="remote-title" title={remote.title} facts={remote.facts}>
          <ButtonLink href={site.links.bookCall} target="_blank" rel="noopener">
            {home.contact.bookCallLabel}
          </ButtonLink>
          <ButtonLink href={`mailto:${site.email}`} variant="secondary">
            {remote.emailLabel}
          </ButtonLink>
          {profiles.map(([label, href]) => (
            <ButtonLink key={label} href={href} variant="secondary" target="_blank" rel="noopener me">
              {label}
            </ButtonLink>
          ))}
        </Option>

        <Option id="internship-title" title={internship.title} text={internship.text} facts={internship.facts}>
          {isAvailable(cv.href) && (
            <ButtonLink href={cv.href} variant="secondary" download>
              {cv.label}
            </ButtonLink>
          )}
        </Option>
      </div>

      <Contact text={contactText} />
    </main>
  );
}

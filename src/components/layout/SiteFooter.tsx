import home from "@content/home.json";
import pages from "@content/pages.json";
import Link from "next/link";
import type { ReactNode } from "react";
import { LogoMark } from "@/components/Logo";
import { trackLink } from "@/lib/analytics";
import { isAvailable } from "@/lib/files";
import { site } from "@/lib/site";
import { MadeWith } from "./MadeWith";

const morePages = [
  { href: "/hire", label: pages.hire.title },
  { href: "/now", label: home.now.title },
  { href: "/research", label: pages.research.title },
  { href: "/colophon", label: pages.colophon.title },
  { href: "/privacy", label: pages.privacy.title },
];

const elsewhere = [
  { href: site.links.linkedin, label: "LinkedIn" },
  { href: site.links.github, label: "GitHub" },
  { href: site.links.medium, label: "Medium" },
  { href: site.links.fiverr, label: "Fiverr" },
  { href: site.links.upwork, label: "Upwork" },
  { href: site.links.cv, label: "CV" },
].filter((link) => isAvailable(link.href));

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <nav aria-label={title} className="flex flex-col gap-3">
      <p className="text-[13px] font-semibold text-ink-2">{title}</p>
      <ul className="flex flex-col text-[15px] md:gap-2">{children}</ul>
    </nav>
  );
}

// Phones get 44px tap targets; desktop keeps the tight list.
const tapTarget = "max-md:inline-flex max-md:min-h-11 max-md:items-center";
const linkClass = `${tapTarget} text-ink transition-colors duration-300 hover:text-blue-text`;

export function SiteFooter() {
  const { footer } = home;

  return (
    <footer className="container-page">
      <div className="grid gap-10 border-t border-line pt-12 pb-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div className="flex flex-col items-start gap-4">
          <Link href="/" className="flex items-center gap-3 text-ink max-md:min-h-11">
            <LogoMark className="h-[27px] w-[30px]" />
            <span className="text-[17px] font-extrabold tracking-[-0.02em] font-stretch-[115%]">{site.name}</span>
          </Link>
          <span className="inline-flex items-center gap-2 rounded-full bg-tint py-1.5 pr-3 pl-2.5 text-[13px] font-medium text-blue-text">
            <span className="size-2 shrink-0 animate-pulse-ring rounded-full bg-green motion-reduce:animate-none" />
            {site.availability.pill}
          </span>
          <a href={`mailto:${site.email}`} {...trackLink(`mailto:${site.email}`)} className={`${tapTarget} text-link text-[15px] font-semibold`}>
            {site.email}
          </a>
          <p className="text-sm text-ink-2">{footer.place}</p>
        </div>

        <Column title={footer.more}>
          {morePages.map((page) => (
            <li key={page.href}>
              <Link href={page.href} className={linkClass}>
                {page.label}
              </Link>
            </li>
          ))}
        </Column>

        <Column title={footer.elsewhere}>
          {elsewhere.map((link) => (
            <li key={link.label}>
              <a href={link.href} {...trackLink(link.href)} {...(link.href.startsWith("http") && { target: "_blank", rel: "noopener me" })} className={linkClass}>
                {link.label}
              </a>
            </li>
          ))}
        </Column>
      </div>


      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 pb-10 text-sm text-ink-2">
        <MadeWith
          before={footer.madeWith}
          emoji={footer.madeWithEmoji}
          after={footer.madeIn}
          afterEmoji={footer.madeInEmoji}
          nextLabel={footer.nextEmoji}
        />
        <a href="#" className={`${tapTarget} transition-colors duration-300 hover:text-ink`}>
          {footer.backToTop}
        </a>
      </div>
    </footer>
  );
}

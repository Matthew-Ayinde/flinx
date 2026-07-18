import { navLinks, site } from "../lib/data";
import { Stagger, StaggerItem } from "./motion";
import { PrimaryLink, SecondaryLink } from "./ui";
import { ArrowIcon } from "./icons";

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 border-t border-line bg-surface">
      {/* Closing CTA */}
      <div className="mx-auto w-full max-w-5xl px-6 py-24 sm:px-8 sm:py-32">
        <Stagger className="flex flex-col items-start gap-6">
          <StaggerItem>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent">
              Contact
            </p>
          </StaggerItem>
          <StaggerItem>
            <h2 className="font-display max-w-3xl text-4xl font-semibold tracking-tight leading-[1.1] sm:text-6xl">
              Got footage sitting in a drive?
              <br />
              Let&apos;s make it earn.
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="max-w-lg text-lg leading-8 text-muted">
              Send the brief, the deadline, and a link to your raw material.
              You&apos;ll get a reply within one business day — usually with a
              first idea attached.
            </p>
          </StaggerItem>
          <StaggerItem className="flex flex-col gap-4 pt-2 sm:flex-row">
            <PrimaryLink href={`mailto:${site.email}`}>
              {site.email}
              <ArrowIcon className="size-4" />
            </PrimaryLink>
            <SecondaryLink href="#work">Back to the work</SecondaryLink>
          </StaggerItem>
        </Stagger>
      </div>

      {/* Footer bar */}
      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-2">
            <p className="font-display text-xl font-semibold tracking-tight">
              {site.name}
            </p>
            <p className="max-w-xs text-sm text-faint">{site.role}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="flex flex-col gap-2">
            {site.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {social.label}{" "}
                  <span className="font-mono text-xs text-faint">
                    {social.handle}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto w-full max-w-5xl px-6 pb-8 sm:px-8">
          <p className="font-mono text-xs text-faint">
            © {new Date().getFullYear()} {site.wordmark}. Cut with intent.
          </p>
        </div>
      </div>
    </footer>
  );
}

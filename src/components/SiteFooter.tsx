import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { company, navLinks } from "@/data/site";
export function SiteFooter() {
  return (
    <footer>
      <Link className="closing" href="/contact">
        <span>
          Get in <em>touch</em>
        </span>
        <ArrowUpRight className="contact-arrow" strokeWidth={1.2} />
        <svg
          className="colonnade"
          viewBox="0 0 540 172"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
        >
          {Array.from({ length: 12 }, (_, i) => (
            <path
              key={i}
              d="M1 172V96a94 94 0 0 1 188 0v76"
              transform={
                "translate(" +
                (349 - i * 31.6) +
                " 172) scale(" +
                Math.pow(0.91, i) +
                ") translate(0 -172)"
              }
            />
          ))}
        </svg>
      </Link>
      <div className="footlinks">
        <div>
          <h2>Contact</h2>
          <a href={company.phoneHref}>{company.phoneDisplay}</a>
          <a href={"mailto:" + company.email}>{company.email}</a>
          <a href={company.whatsappHref()}>WhatsApp ↗</a>
        </div>
        <div>
          <h2>Office</h2>
          {company.address.line1}
          <br />
          {company.address.line2}
          <br />
          {company.address.city} {company.address.postalCode}
        </div>
        <div>
          <h2>Explore</h2>
          {navLinks.slice(0, 4).map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </div>
        <div>
          <h2>Group &amp; legal</h2>
          <Link href="/leadership">Leadership</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/privacy-policy">Privacy</Link>
          <Link href="/terms-and-conditions">Terms</Link>
        </div>
      </div>
      <div className="credits">
        <span>
          © {new Date().getFullYear()} {company.name}
        </span>
        <a href={company.engineeredBy.url}>Website by Mindlooms ↗</a>
      </div>
    </footer>
  );
}

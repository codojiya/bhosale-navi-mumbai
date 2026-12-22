"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { company, navLinks } from "@/data/site";
import { BrandLogo } from "./BrandLogo";

export function SiteHeader() {
  const path = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();
  return (
    <>
      <header className={path === "/" ? "mast cover" : "mast"}>
        <Link href="/" aria-label="Bhosale Patekar Group home">
          <BrandLogo className="signature" />
        </Link>
        <Link className="desktop-link" href="/projects">
          Projects
        </Link>
        <Link className="enquire" href="/contact#enquiry">
          Enquire now <ArrowUpRight size={17} />
        </Link>
        <button
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
        >
          Menu <span className="bars" />
        </button>
      </header>
      <dialog ref={menu} className="directory" aria-label="Main navigation">
        <div className="menu-layout">
          <Image
            src="/images/editorial/legacy-concrete.webp"
            alt=""
            sizes="34vw" width={920}
            height={900}
          />
          <button onClick={close}>
            Close <X />
          </button>
          <nav
            onClick={(e) => {
              if ((e.target as Element).closest("a")) close();
            }}
          >
            <div>
              {[{ href: "/", label: "Home" }, ...navLinks].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={l.href === path ? "page" : undefined}
                >
                  {l.label}
                </Link>
              ))}
            </div>
            <div>
              {["Ongoing", "Completed", "Upcoming"].map((s) => (
                <Link key={s} href={"/projects/" + s.toLowerCase()}>
                  {s} projects
                </Link>
              ))}
              <Link href="/leadership">Leadership</Link>
              <Link href="/residential">Residential</Link>
              <Link href="/commercial">Commercial</Link>
              <a className="mt-8" href={company.phoneHref}>
                {company.phoneDisplay}
              </a>
              <a href={company.whatsappHref()}>WhatsApp ↗</a>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}

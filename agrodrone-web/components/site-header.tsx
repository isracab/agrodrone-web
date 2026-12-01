"use client";
import { SiteImage } from "@/components/site-image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { QuoteLink } from "@/components/quote-link";
import { useState } from "react";
const brands = [
  ["/dji-agriculture/", "dji-agriculture", "DJI Agriculture"],
  ["/dji-enterprise/", "dji-enterprise", "DJI Enterprise"],
  ["/fjdynamics/", "fjdynamics", "FJDynamics"],
];
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" aria-label="Agrodrone, inicio" className="brand-home">
          <SiteImage
            src="/images/agrodrone-logo.png"
            alt="Agrodrone"
            width="160"
            height="64"
          />
        </Link>
        <button
          className={open ? "menu-toggle is-open" : "menu-toggle"}
          aria-label={open ? "Cerrar navegación" : "Abrir navegación"}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          <span className="hamburger-lines" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
        <nav
          id="main-nav"
          aria-label="Navegación principal"
          className={open ? "navigation is-open" : "navigation"}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setOpen(false);
              document
                .querySelector<HTMLButtonElement>(".menu-toggle")
                ?.focus();
            }
          }}
        >
          {brands.map(([href, img, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={path.startsWith(href) ? "page" : undefined}
              onClick={() => setOpen(false)}
              className="brand-link"
            >
              <SiteImage
                src={"/images/" + img + "-clean.svg"}
                alt={label}
                width="165"
                height="50"
              />
            </Link>
          ))}
          <Link href="/robotica/" className="navigation-secondary navigation-robotics" aria-current={path.startsWith("/robotica/") ? "page" : undefined} onClick={() => setOpen(false)}>Robótica</Link>
          <Link href="/promociones/" className="navigation-secondary navigation-promotions" onClick={() => setOpen(false)}>Promociones vigentes</Link>
          <Link
            href="/contacto/"
            className="navigation-secondary navigation-contact"
            aria-current={path.startsWith("/contacto") ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            Contacto
          </Link>
          <QuoteLink
            className="button button-small"
            product="un equipo Agrodrone"
            onClick={() => setOpen(false)}
          >
            Cotizar equipo
          </QuoteLink>
        </nav>
      </div>
    </header>
  );
}

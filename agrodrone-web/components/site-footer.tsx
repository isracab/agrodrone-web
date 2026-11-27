import { SiteImage } from "@/components/site-image";
import Link from "next/link";
import { QuoteLink } from "@/components/quote-link";
import { contacts } from "@/lib/catalog";
const brands = [
  {
    name: "DJI Agriculture",
    image: "dji-agriculture",
    href: "/dji-agriculture/",
  },
  { name: "DJI Enterprise", image: "dji-enterprise", href: "/dji-enterprise/" },
  { name: "FJDynamics", image: "fjdynamics", href: "/fjdynamics/" },
];
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div
        className="container authorized-brands footer-brand-row"
        aria-label="Nuestras marcas"
      >
        {brands.map((b) => (
          <Link href={b.href} key={b.image} className="authorized-brand">
            <SiteImage
              src={"/images/" + b.image + "-clean.svg"}
              alt={b.name}
              width="210"
              height="50"
              loading="lazy"
            />
          </Link>
        ))}
      </div>
      <div className="container footer-grid">
        <div>
          <p>
            Tecnología que transforma
            <br />
            tu forma de trabajar.
          </p>
          <div className="social-links">
            <a
              href="https://www.instagram.com/agrodrone_mx/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Agrodrone (otra pestaña)"
            >
              <SiteImage
                src="/images/icons/instagram.svg"
                alt=""
                width="24"
                height="24"
              />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=100088840017861"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook de Agrodrone (otra pestaña)"
            >
              <SiteImage
                src="/images/icons/facebook.svg"
                alt=""
                width="24"
                height="24"
              />
            </a>
          </div>
        </div>
        <div>
          <h2>Explora</h2>
          <Link href="/dji-agriculture/">DJI Agriculture</Link>
          <Link href="/dji-enterprise/">DJI Enterprise</Link>
          <Link href="/fjdynamics/">FJDynamics</Link>
          <Link href="/promociones/">Promociones</Link>
          <QuoteLink
            className="footer-quote-link"
            product="un equipo Agrodrone"
          >
            Cotiza tu equipo
          </QuoteLink>
        </div>
        <div className="footer-contacts">
          <h2>Hablemos de tu proyecto</h2>
          {contacts.map((c) => (
            <a
              href={"https://wa.me/" + c.wa}
              key={c.wa}
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiteImage
                src="/images/icons/whatsapp.svg"
                alt=""
                width="24"
                height="24"
              />
              <strong>{c.name}</strong>
              <span className="contact-number">{c.phone}</span>
              <span className="sr-only"> (abrir WhatsApp en otra pestaña)</span>
            </a>
          ))}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Agrodrone México</span>
        <span>Precios y disponibilidad sujetos a confirmación.</span>
        <Link href="/aviso-de-privacidad/">Privacidad</Link>
      </div>
    </footer>
  );
}

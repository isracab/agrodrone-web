"use client";
import { SiteImage } from "@/components/site-image";
import Link from "next/link";
import { QuoteLink } from "@/components/quote-link";
import { useEffect, useId, useRef, useState } from "react";
const slides = [
  {
    id: "t55",
    brand: "dji-agriculture",
    eyebrow: "DJI AGRICULTURE · NUEVO LANZAMIENTO",
    title: "Nuevo",
    emphasis: "DJI Agras T55.",
    description:
      "Una nueva incorporación para tu campo. Conoce el Agras T55 y encuentra la configuración para tu próxima jornada.",
    image: "/images/agras-t55-01.jpg",
    alt: "Nuevo DJI Agras T55 en el campo",
    href: "/dji-agriculture/#t55",
    cta: "Conocer el T55",
    caption: "DJI AGRICULTURE · AGRAS T55",
  },
  {
    id: "mavic",
    brand: "dji-enterprise",
    eyebrow: "DJI ENTERPRISE · SERIE MAVIC 3",
    title: "Observa. Mide.",
    emphasis: "Decide mejor.",
    description:
      "Mavic 3E para cartografía y levantamientos; Mavic 3T para inspección térmica. Una línea compacta para capturar los datos que tu operación necesita.",
    image: "/images/enterprise/mavic-3-enterprise-hero.jpg",
    alt: "Drones DJI Mavic 3 Enterprise y sus cámaras",
    href: "/dji-enterprise/#mavic-3",
    cta: "Conocer la línea Mavic",
    caption: "MAVIC 3 ENTERPRISE · CARTOGRAFÍA E INSPECCIÓN",
  },
  {
    id: "at2-max",
    brand: "fjdynamics",
    eyebrow: "FJDYNAMICS · AUTOGUIADO AGRÍCOLA",
    title: "Tu campo.",
    emphasis: "Un rumbo preciso.",
    description:
      "Conoce el autoguiado AT2 MAX para tu maquinaria agrícola. Consulta con nuestro equipo la compatibilidad y la configuración para tus labores.",
    image: "/images/fjd-at2-max-hero.svg",
    alt: "Kit de autoguiado FJDynamics AT2 MAX con volante y pantalla",
    href: "/fjdynamics/",
    cta: "Conocer el AT2 MAX",
    caption: "FJDYNAMICS · AUTOGUIADO AT2 MAX",
  },
];
function HeroHeading({ as: Tag, children, className }: { as: "h1" | "h2"; children: React.ReactNode; className: string }) { return <Tag className={className}>{children}</Tag>; }
export function HomeHero() {
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [hasMoved, setHasMoved] = useState(false);
  const id = useId();
  const start = useRef<{ x: number; y: number } | null>(null);
  const slide = slides[index];
  useEffect(() => {
    if (previous === null) return;
    const timeout = window.setTimeout(() => setPrevious(null), 800);
    return () => window.clearTimeout(timeout);
  }, [previous]);
  function move(n: number) {
    if (previous !== null) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setPrevious(reduceMotion ? null : index);
    setHasMoved(!reduceMotion);
    setIndex((i) => (i + n + slides.length) % slides.length);
  }
  return (
    <section
      className="home-hero home-carousel animated-hero"
      aria-label="Soluciones destacadas de Agrodrone"
      aria-roledescription="carrusel"
      onKeyDown={(e) => {
        if (e.target instanceof HTMLElement && e.target.tagName === "BUTTON") {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            move(1);
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            move(-1);
          }
        }
      }}
      onTouchStart={(e) => {
        const p = e.changedTouches[0];
        start.current = { x: p.clientX, y: p.clientY };
      }}
      onTouchEnd={(e) => {
        if (start.current) {
          const p = e.changedTouches[0];
          const dx = p.clientX - start.current.x,
            dy = p.clientY - start.current.y;
          if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy))
            move(dx < 0 ? 1 : -1);
        }
        start.current = null;
      }}
    >
      <div className="hero-stage" id={id}>
        {slides.map((s, i) => (
          <div
            key={s.id}
            className={
              "hero-panel slide-" +
              s.id +
              (i === index
                ? " is-current" + (hasMoved ? " is-incoming" : "")
                : i === previous
                  ? " is-outgoing"
                  : "")
            }
            aria-hidden={i !== index}
            inert={i !== index}
          >
            <div className="hero-visual" aria-hidden="true" />
            <SiteImage
              className={
                "hero-photo" +
                (s.id === "at2-max" ? " guidance-hero-photo" : "")
              }
              src={s.image}
              sizes="100vw"
              alt={s.alt}
              width="2560"
              height="1440"
              fetchPriority={i === 0 ? "high" : undefined}
              loading={i === 0 ? "eager" : "lazy"}
            />
            <div className="hero-shade" />
            <div className="container hero-copy">
              <SiteImage
                className="hero-brand-mark"
                src={"/images/" + s.brand + "-clean.svg"}
                alt={
                  s.brand === "fjdynamics"
                    ? "FJDynamics"
                    : s.brand === "dji-enterprise"
                      ? "DJI Enterprise"
                      : "DJI Agriculture"
                }
                width="160"
                height="32"
              />
              <p className="eyebrow light">{s.eyebrow}</p>
              <HeroHeading className="hero-heading" as={i === 0 ? "h1" : "h2"}>
                {s.title}
                <br />
                <em>{s.emphasis}</em>
              </HeroHeading>
              <p>{s.description}</p>
              <div className="actions">
                <Link href={s.href} className="button">
                  {s.cta}
                </Link>
                <QuoteLink
                  product={"asesoría sobre " + s.caption}
                  className="button ghost"
                >
                  Hablar con un asesor
                </QuoteLink>
              </div>
            </div>
            <div className="hero-caption">{s.caption}</div>
          </div>
        ))}
      </div>
      <button
        className="gallery-arrow gallery-prev"
        type="button"
        onClick={() => move(-1)}
        aria-controls={id}
        aria-label="Anuncio anterior"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path
            d="m14 6-6 6 6 6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <button
        className="gallery-arrow gallery-next"
        type="button"
        onClick={() => move(1)}
        aria-controls={id}
        aria-label="Anuncio siguiente"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path
            d="m10 6 6 6-6 6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        Anuncio {index + 1} de {slides.length}: {slide.caption}
      </span>
    </section>
  );
}

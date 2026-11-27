"use client";
import { SiteImage } from "@/components/site-image";
import { useId, useRef, useState } from "react";
import { branches } from "@/lib/branches";
export function BranchLocations() {
  const [index, setIndex] = useState(0);
  const id = useId();
  const start = useRef<number | null>(null);
  function move(delta: number) {
    setIndex((i) => (i + delta + branches.length) % branches.length);
  }
  return (
    <section
      className="section container branches-section"
      aria-labelledby="sucursales-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">CERCA DE TU OPERACIÓN</p>
          <h2 id="sucursales-title">Nuestras sucursales.</h2>
        </div>
        <p>
          Visítanos en Morelos y Chihuahua. Consulta nuestras ubicaciones y
          encuentra cómo llegar.
        </p>
      </div>
      <div
        className="branch-carousel"
        role="region"
        aria-label="Fotos de nuestras sucursales"
        aria-roledescription="carrusel"
        onKeyDown={(e) => {
          if (
            e.target instanceof HTMLElement &&
            e.target.tagName === "BUTTON"
          ) {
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
      >
        <div
          id={id}
          className="branch-slides"
          onTouchStart={(e) => {
            start.current = e.changedTouches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (start.current !== null) {
              const dx = e.changedTouches[0].clientX - start.current;
              if (Math.abs(dx) > 45) move(dx < 0 ? 1 : -1);
            }
            start.current = null;
          }}
        >
          {branches.map((branch, i) => (
            <div key={branch.id} className="branch-slide" hidden={index !== i}>
              {branch.photo ? (
                <SiteImage
                  src={branch.photo}
                  alt={branch.photoAlt}
                  width="1600"
                  height="1200"
                  loading="lazy"
                />
              ) : (
                <div className="branch-photo-pending">
                  <svg
                    width="60"
                    height="60"
                    viewBox="0 0 48 48"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M8 20h32v21H8zM5 20l6-12h26l6 12M18 41V28h12v13M8 20v5h8v-5M16 20v5h8v-5M24 20v5h8v-5M32 20v5h8v-5" />
                  </svg>
                  <p>{branch.name}</p>
                  <span>Fotografías y ubicación próximamente</span>
                </div>
              )}
              <div className="branch-photo-caption">
                <span>{branch.name}</span>
                {branch.address && (
                  <span>{branch.address[branch.address.length - 1]}</span>
                )}
              </div>
            </div>
          ))}
        </div>
        <button
          className="gallery-arrow gallery-prev"
          type="button"
          aria-controls={id}
          aria-label="Sucursal anterior"
          onClick={() => move(-1)}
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
          aria-controls={id}
          aria-label="Sucursal siguiente"
          onClick={() => move(1)}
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
          {branches[index].name}, foto {index + 1} de {branches.length}
        </span>
      </div>
      <div className="branch-addresses">
        {branches.map((branch, i) => (
          <article
            key={branch.id}
            className={"branch-address" + (index === i ? " is-selected" : "")}
          >
            <h3>{branch.name}</h3>
            {branch.address ? (
              <>
                <address>
                  {branch.address.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
                <a
                  href={branch.mapsUrl}
                  className="button outline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver en Google Maps
                  <span className="sr-only"> (otra pestaña)</span>
                </a>
              </>
            ) : (
              <>
                <p>
                  Próximamente compartiremos la dirección y las fotografías de
                  esta sucursal.
                </p>
                <span className="branch-pending-label">
                  Ubicación pendiente
                </span>
              </>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

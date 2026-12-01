"use client";
import { SiteImage } from "@/components/site-image";
import { useId, useRef, useState } from "react";
export type GalleryImage = { src: string; alt: string; cutout?: boolean; contain?: boolean };
export function ProductGallery({
  images,
  label,
}: {
  images: GalleryImage[];
  label: string;
}) {
  const [index, setIndex] = useState(0);
  const id = useId();
  const start = useRef<{x:number;y:number} | null>(null);
  function move(delta: number) {
    setIndex((current) => (current + delta + images.length) % images.length);
  }
  return (
    <section
      className="product-gallery side-controls"
      aria-label={"Galería de " + label}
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
    >
      <div
        className="gallery-frame"
        id={id}
        onTouchStart={(e) => {
          start.current = {x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY};
        }}
        onTouchEnd={(e) => {
          if (start.current !== null) {
            const dx = e.changedTouches[0].clientX - start.current.x;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - start.current.y)) move(dx < 0 ? 1 : -1);
          }
          start.current = null;
        }}
      >
        {images.map((image, i) => (
          <div
            key={image.src}
            className={"gallery-slide" + (image.cutout ? " studio-slide" : "") + (image.contain ? " contain-slide" : "")}
            hidden={i !== index}
          >
            <SiteImage
              src={image.src}
              alt={image.alt}
              width="1200"
              height="800"
              loading="lazy"
            />
          </div>
        ))}
        {images.length > 1 && <><button
          type="button"
          className="gallery-arrow gallery-prev"
          onClick={() => move(-1)}
          aria-controls={id}
          aria-label={"Foto anterior de " + label}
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
          type="button"
          className="gallery-arrow gallery-next"
          onClick={() => move(1)}
          aria-controls={id}
          aria-label={"Foto siguiente de " + label}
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
        </button></>}
      </div>
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        Foto {index + 1} de {images.length}
      </span>
    </section>
  );
}

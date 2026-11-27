"use client";
import { useEffect, useRef, useState } from "react";
import { SiteImage } from "@/components/site-image";
import { publicPath } from "@/lib/site-path";

type Props = { brand: "dji-agriculture" | "dji-enterprise" | "fjdynamics"; video: string; poster: string; title: string; description: string; href: string; cta: string; variant?: "agriculture" | "enterprise" | "fjd" };
export function VideoCategoryHero({ brand, video, poster, title, description, href, cta, variant = "enterprise" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const label = brand === "dji-agriculture" ? "DJI Agriculture" : brand === "dji-enterprise" ? "DJI Enterprise" : "FJDynamics";
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { setEnabled(!motion.matches); if (motion.matches) ref.current?.pause(); };
    update(); motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);
  function toggle() {
    if (!ref.current) return;
    if (!enabled) { setEnabled(true); return; }
    if (playing) ref.current.pause();
    else { setEnabled(true); void ref.current.play().catch(() => setPlaying(false)); }
  }
  return <section className={"category-hero dark video-category video-category-" + variant}>
    <SiteImage className="video-category-poster" src={poster} alt="" fetchPriority="high" />
    <video hidden={failed} ref={ref} className="video-category-media" src={enabled ? video : undefined} poster={publicPath(poster)} autoPlay={enabled} muted loop playsInline preload="none" aria-hidden="true" onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => {setFailed(true);setPlaying(false);}} />
    <div className="video-category-shade" />
    <div className="container video-category-copy"><SiteImage className="video-category-logo" src={"/images/" + brand + "-clean.svg"} alt={label} width="340" height="80" /><h1>{title}</h1><p>{description}</p><a className="button" href={href}>{cta}</a></div>
    <div className="container video-category-controls">{!failed && <button className="video-playback" type="button" onClick={toggle} aria-label={playing ? "Pausar video de " + label : "Reproducir video de " + label}>{playing ? "Pausar video" : "Reproducir video"}</button>}<a href={video} target="_blank" rel="noopener noreferrer">Ver video original<span className="sr-only"> (otra pestaña)</span></a></div>
  </section>;
}

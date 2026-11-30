import Link from "next/link";
import { publicPath } from "@/lib/site-path";
export const metadata = {title: "Autoguiado FJDynamics", robots: {index:false,follow:true}, alternates:{canonical:"/fjdynamics/"}};
export default function LegacyFjd(){return <main id="contenido" className="section container"><meta httpEquiv="refresh" content={"0;url="+publicPath("/fjdynamics/#fjd-at2-max")} /><h1>Autoguiado FJDynamics</h1><p>La información del equipo se encuentra en su página de FJDynamics.</p><Link className="button" href="/fjdynamics/#fjd-at2-max">Conocer el AT2 MAX</Link></main>}

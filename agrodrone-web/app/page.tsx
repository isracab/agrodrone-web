export const metadata = canonical("/");
import { canonical } from "@/lib/metadata";
import { SiteImage } from "@/components/site-image";
import { HomeHero } from "@/components/home-hero";
import Link from "next/link";
export default function Home() {
  return (
    <main id="contenido">
      <HomeHero />
      <section id="soluciones" className="section container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">TECNOLOGÍA CON PROPÓSITO</p>
            <h2>
              Cuatro líneas.
              <br />
              Más posibilidades.
            </h2>
          </div>
          <p>
            Desde el primer surco hasta la próxima misión. Elige la solución que
            acompaña tu trabajo.
          </p>
        </div>
        <div className="solution-grid">
          <Link className="solution-card agriculture" href="/dji-agriculture/">
            <SiteImage
              src="/images/agras-t100-02.jpg"
              alt="DJI Agras T100"
              loading="lazy"
            />
            <div>
              <span className="eyebrow light">AGRICULTURA</span>
              <h3 className="solution-brand">
                <SiteImage
                  src="/images/dji-agriculture-clean.svg"
                  alt="DJI Agriculture"
                  width="300"
                  height="70"
                  loading="lazy"
                />
              </h3>
              <p>Drones Agras para pulverización y dispersión.</p>
              <span className="text-link">Explorar drones Agras</span>
            </div>
          </Link>
          <Link className="solution-card enterprise" href="/dji-enterprise/">
            <SiteImage
              src="/images/enterprise/matrice-400-hq-1.jpg"
              alt="DJI Matrice 400"
              loading="lazy"
            />
            <div>
              <span className="eyebrow light">INDUSTRIA</span>
              <h3 className="solution-brand">
                <SiteImage
                  src="/images/dji-enterprise-clean.svg"
                  alt="DJI Enterprise"
                  width="300"
                  height="70"
                  loading="lazy"
                />
              </h3>
              <p>Captura de datos, inspección y operación remota.</p>
              <span className="text-link">Conocer los equipos</span>
            </div>
          </Link>
          <Link className="solution-card guidance" href="/fjdynamics/">
            <SiteImage
              src="/images/fjd-official/at2-max-1.webp"
              alt="Sistema de autoguiado FJDynamics"
              loading="lazy"
            />
            <div>
              <span className="eyebrow light">AGRICULTURA DE PRECISIÓN</span>
              <h3 className="solution-brand">
                <SiteImage
                  src="/images/fjdynamics-clean.svg"
                  alt="FJDynamics"
                  width="300"
                  height="70"
                  loading="lazy"
                />
              </h3>
              <p>Una nueva forma de conducir tu trabajo en el campo.</p>
              <span className="text-link">Descubrir el autoguiado</span>
            </div>
          </Link>
          <Link className="solution-card robotics" href="/robotica/">
            <SiteImage src="/images/catalog/unitree-go2w.webp" alt="Robot Unitree Go2-W con ruedas" loading="lazy" />
            <div><span className="eyebrow light">MOVILIDAD E INTEGRACIÓN</span><h3>Robótica</h3><p>Robots cuadrúpedos y soluciones de limpieza aérea.</p><span className="text-link">Explorar Robótica</span></div>
          </Link>
        </div>
      </section>
      <section className="section container latest-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">LO MÁS NUEVO</p>
            <h2>
              Nuevas posibilidades
              <br />
              para tu operación.
            </h2>
          </div>
          <p>
            Próximamente en nuestra selección Enterprise.
          </p>
        </div>
        <div className="latest-grid">
          <article className="latest-card">
            <SiteImage
              src="/images/enterprise/matrice-5t-hq-1.jpg"
              width="374"
              height="374"
              alt="DJI Matrice 5T"
              loading="lazy"
            />
            <div>
              <p className="eyebrow">DJI ENTERPRISE · PRÓXIMAMENTE</p>
              <h3>Matrice 5T</h3>
              <p>La próxima incorporación a nuestra línea Enterprise.</p>
              <Link
                href="/dji-enterprise/#matrice-5t"
                className="button outline"
              >
                Conocer Matrice 5T
              </Link>
            </div>
          </article>

        </div>
      </section>
    </main>
  );
}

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
              Tres líneas.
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
              src="/images/fjd-portada.webp"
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
        </div>
      </section>
      <section className="feature-band">
        <div className="container feature-grid">
          <div>
            <p className="eyebrow">LA ELECCIÓN EMPIEZA CONTIGO</p>
            <h2>
              El equipo adecuado
              <br />
              para tu operación.
            </h2>
            <p>
              Cuéntanos qué haces, dónde trabajas y qué necesitas resolver. Te
              ayudamos a comparar las opciones del catálogo.
            </p>
            <Link href="/contacto/" className="button">
              Encontrar mi solución
            </Link>
          </div>
          <div className="service-list">
            <article>
              <h3>Explora con claridad</h3>
              <p>Conoce las aplicaciones y características de cada línea.</p>
            </article>
            <article>
              <h3>Compara tus opciones</h3>
              <p>Relaciona el equipo con las necesidades de tu proyecto.</p>
            </article>
            <article>
              <h3>Cotiza con un asesor</h3>
              <p>
                Confirma configuración, precio y disponibilidad directamente con
                Agrodrone.
              </p>
            </article>
          </div>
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
            Descubre las novedades de nuestras líneas agrícola y Enterprise.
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
          <article className="latest-card">
            <SiteImage
              src="/images/agras-t55-01.jpg"
              width="800"
              height="600"
              alt="DJI Agras T55"
              loading="lazy"
            />
            <div>
              <p className="eyebrow">DJI AGRICULTURE</p>
              <h3>Agras T55</h3>
              <p>Conoce el T55 y encuentra una configuración para tu campo.</p>
              <Link href="/dji-agriculture/#t55" className="button outline">
                Conocer Agras T55
              </Link>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

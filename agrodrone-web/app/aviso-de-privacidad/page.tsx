import { canonical } from "@/lib/metadata";
import type { Metadata } from "next";
export const metadata: Metadata = { ...canonical("/aviso-de-privacidad/"), title: "Información de privacidad" };
export default function Privacy() {
  return (
    <main id="contenido" className="section container prose">
      <p className="eyebrow">AGRODRONE</p>
      <h1>Información de privacidad</h1>
      <p>
        Aquí explicamos cómo funciona el contacto y la analítica de este sitio
        de Agrodrone México, y qué opciones tienes al navegar.
      </p>
      <h2>Consultas y contacto</h2>
      <p>
        El formulario prepara un mensaje localmente en tu navegador. No almacena
        ni envía tus datos a un servidor de Agrodrone. Al abrir y enviar el
        mensaje por WhatsApp, los compartes con el asesor y con esa plataforma,
        conforme a sus políticas.
      </p>
      <h2>Analítica opcional</h2>
      <p>
        {process.env.NEXT_PUBLIC_CLARITY_ID ? <>Microsoft Clarity solo se carga si aceptas la
        analítica. Puede reconstruir interacciones y generar mapas de calor para
        mejorar el sitio. Los campos del formulario y su contenido se excluyen
        de la captura mediante enmascaramiento.</> : <>La analítica de comportamiento está desactivada. Este sitio no carga Microsoft Clarity.</>}
      </p>
      <h2>Tu elección</h2>
      <p>
        {process.env.NEXT_PUBLIC_CLARITY_ID ? <>Puedes aceptar o rechazar la analítica y cambiar tu decisión desde
        “Preferencias de privacidad”. La elección se recuerda en este navegador.
        Al desactivarla, el sitio se recarga para detener la integración.</> : <>Si habilitamos analítica opcional, te pediremos tu consentimiento antes de cargarla.</>}
      </p>
      <h2>Servicios externos</h2>
      <p>
        Los enlaces a WhatsApp, redes sociales y DJI te llevan a servicios con
        sus propias políticas de privacidad.
      </p>
    </main>
  );
}

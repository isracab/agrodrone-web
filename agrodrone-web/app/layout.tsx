import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { publicPath } from "@/lib/site-path";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { WhatsAppEvents } from "@/components/whatsapp-events";
import "./globals.css";
const origin = process.env.NEXT_PUBLIC_SITE_URL;
export const metadata: Metadata = {
  ...(origin ? { metadataBase: new URL(origin) } : {}),
  title: {
    default: "Agrodrone | Tecnología para el campo y la industria",
    template: "%s | Agrodrone",
  },
  description:
    "Drones DJI Agriculture, soluciones DJI Enterprise y autoguiado FJDynamics. Explora los equipos y cotiza con Agrodrone México.",
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: "Agrodrone",
    ...(origin
      ? {
          images: [
            { url: new URL(publicPath("/images/agrodrone-og.jpg"), origin).href, alt: "Agrodrone México", width: 1200, height: 630 },
          ],
        }
      : {}),
  },
  twitter: { card: "summary_large_image", images: origin ? [new URL(publicPath("/images/agrodrone-og.jpg"), origin).href] : [] },
  icons: { icon: publicPath("/images/agrodrone-favicon.jpg") },
  robots: { index: !!origin, follow: true },
};
export const viewport: Viewport = { themeColor: "#131c18" };
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" data-scroll-behavior="smooth">
      <body style={{ "--studio-background": `url("${publicPath("/images/neutral-studio.webp")}")` } as CSSProperties}>
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppEvents />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}

"use client";
import type { ReactNode } from "react";
import { salesWhatsAppUrl } from "@/lib/sales";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
export function QuoteLink({
  product,
  children = "Cotizar este equipo",
  className = "button",
  onClick,
  message,
}: {
  product: string;
  children?: ReactNode;
  className?: string;
  onClick?: () => void;
  message?: string;
}) {
  return (
    <a
      className={className}
      href={salesWhatsAppUrl(
        message || "Hola, me interesa " +
          product +
          ". ¿Me pueden asesorar y compartir una cotización?",
      )}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        onClick?.();

      }}
    >
      <WhatsAppIcon />
      {children}
      <span className="sr-only"> (abre WhatsApp en otra pestaña)</span>
    </a>
  );
}

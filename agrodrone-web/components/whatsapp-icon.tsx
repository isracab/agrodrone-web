import { SiteImage } from "@/components/site-image";
export function WhatsAppIcon({
  className = "whatsapp-icon",
}: {
  className?: string;
}) {
  return (
    <SiteImage
      className={className}
      src="/images/icons/whatsapp.svg"
      width="20"
      height="20"
      alt=""
      aria-hidden="true"
    />
  );
}

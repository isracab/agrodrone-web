import type { ComponentProps } from "react";
import { publicPath } from "@/lib/site-path";

export function SiteImage({ src, ...props }: ComponentProps<"img">) {
  return <img {...props} src={typeof src === "string" ? publicPath(src) : src} />;
}

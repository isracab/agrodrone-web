import type { ComponentProps } from "react";
import { publicPath } from "@/lib/site-path";
import variants from "@/data/image-variants.json";
export function SiteImage({src, sizes, srcSet, ...props}: ComponentProps<"img">) {
 const list = typeof src === "string" ? (variants as Record<string,{src:string;width:number}[]>)[src] : undefined;
 return <img {...props} sizes={sizes || (list?.length ? "(max-width: 800px) 100vw, 60vw" : undefined)} srcSet={srcSet || (list?.length ? list.map(i=>publicPath(i.src)+" "+i.width+"w").join(", ") : undefined)} src={typeof src === "string" ? publicPath(list?.at(-1)?.src || src) : src} />;
}

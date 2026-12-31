import { cn } from "@/lib/cn";

/** Plain <img>: the crop art is a small SVG, and real uploads can come from any image host. */
export function BatchImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={cn("h-full w-full object-cover", className)} />;
}

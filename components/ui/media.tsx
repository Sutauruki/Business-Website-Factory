/**
 * Responsive image with a fixed aspect ratio, built on `next/image`
 * (automatic resizing, modern formats and lazy loading).
 */
import Image from "next/image";
import type { ImageAsset } from "@/lib/types";
import { cn } from "@/lib/utils";

interface MediaProps {
  image: ImageAsset;
  /** Tailwind aspect class, e.g. "aspect-[4/5]". Omit when the parent sets the size. */
  aspect?: string;
  /** The `sizes` hint tells the browser which image width to download. */
  sizes: string;
  className?: string;
  imageClassName?: string;
  /** Load immediately — use only for the main hero image. */
  priority?: boolean;
  /** Treat the image as decorative (empty alt). */
  decorative?: boolean;
}

export function Media({ image, aspect, sizes, className, imageClassName, priority, decorative }: MediaProps) {
  return (
    <div className={cn(!/\babsolute\b/.test(className ?? "") && "relative", "overflow-hidden bg-surface", aspect, className)}>
      <Image
        src={image.src}
        alt={decorative ? "" : image.alt}
        fill
        sizes={sizes}
        preload={priority}
        fetchPriority={priority ? "high" : undefined}
        quality={75}
        className={cn("object-cover", imageClassName)}
        style={image.position ? { objectPosition: image.position } : undefined}
      />
    </div>
  );
}

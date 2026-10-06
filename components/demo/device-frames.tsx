/** Browser and phone frames used to present template previews on the showcase. */
import Image from "next/image";
import { cn } from "@/lib/utils";

interface FrameProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function BrowserFrame({ src, alt, className, priority, sizes = "(min-width: 1024px) 60vw, 100vw", url }: FrameProps & { url?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-white/10 bg-[#1c1d21] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.04)]",
        className,
      )}
    >
      <div className="flex h-8 items-center gap-3 border-b border-white/5 px-3 sm:h-9">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        {url ? (
          <span className="mx-auto hidden max-w-[60%] truncate rounded-md bg-white/5 px-3 py-0.5 text-[0.68rem] text-white/50 sm:block">{url}</span>
        ) : null}
      </div>
      <Image src={src} alt={alt} width={1280} height={800} sizes={sizes} priority={priority} className="block h-auto w-full" />
    </div>
  );
}

export function PhoneFrame({ src, alt, className, priority, sizes = "(min-width: 1024px) 14vw, 30vw" }: FrameProps) {
  return (
    <div
      className={cn(
        !/\babsolute\b/.test(className ?? "") && "relative",
        "overflow-hidden rounded-[2rem] border-[5px] border-[#16171a] bg-[#16171a] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.08)] sm:rounded-[2.4rem] sm:border-[7px]",
        className,
      )}
    >
      <span aria-hidden="true" className="absolute top-1.5 left-1/2 z-10 h-4 w-[34%] -translate-x-1/2 rounded-full bg-[#16171a] sm:top-2 sm:h-5" />
      <Image src={src} alt={alt} width={420} height={910} sizes={sizes} priority={priority} className="block h-auto w-full rounded-[1.6rem] sm:rounded-[1.9rem]" />
    </div>
  );
}

/**
 * Videos — sermons, livestreams, tutorials or showreels that link out to
 * YouTube (or any other video page). Thumbnails are regular images, so no
 * video player or third-party script is loaded.
 */
import { CtaButton } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Media } from "@/components/ui/media";
import { Section, SectionHeader } from "@/components/ui/section";
import { SmartLink } from "@/components/ui/smart-link";
import { resolveHref } from "@/lib/links";
import type { ResolvedSite } from "@/lib/resolve-site";
import type { TemplateId, VideoItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import type { SectionProps } from "./shared";

function PlayBadge({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("inline-flex items-center justify-center bg-white text-black shadow-lg", className)}>
      <Icon name="play" className="size-[45%] translate-x-[6%]" strokeWidth={0} />
    </span>
  );
}

/** Title link to the video; stretched over the whole card. */
function VideoLink({ site, video, children, className }: { site: ResolvedSite; video: VideoItem; children: React.ReactNode; className?: string }) {
  const link = resolveHref(site, video.href);
  return (
    <SmartLink href={link.href} external={link.external} className={cn("after:absolute after:inset-0", className)}>
      {children}
      {link.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </SmartLink>
  );
}

const cardStyles: Record<Exclude<TemplateId, "worship">, { title: string; meta: string; media: string; tone: "default" | "surface" | "dark" }> = {
  modern: { title: "text-lg font-bold leading-snug", meta: "text-sm text-muted", media: "rounded-card", tone: "default" },
  editorial: { title: "font-display text-2xl font-light leading-snug", meta: "text-[0.72rem] tracking-[0.16em] uppercase text-muted", media: "", tone: "default" },
  minimal: { title: "font-medium", meta: "text-sm text-muted", media: "rounded-media", tone: "default" },
  bold: { title: "text-xl font-extrabold leading-snug", meta: "text-sm font-semibold text-muted", media: "rounded-card border-2 border-ink", tone: "surface" },
  luxury: { title: "font-display text-2xl font-light leading-snug", meta: "text-[0.68rem] tracking-[0.28em] uppercase text-ink-fg/75", media: "", tone: "dark" },
};

export function VideosSection({ site, index, context = "home" }: SectionProps) {
  const videos = site.content.videos;
  if (!videos) return null;
  const t = site.template.id;
  const heading = { eyebrow: videos.eyebrow, title: videos.title, intro: videos.intro };
  const items = context === "page" ? videos.items : videos.items.slice(0, t === "worship" ? 5 : 3);

  if (t === "worship") {
    const [lead, ...rest] = items;
    return (
      <Section site={site} id="videos" tone="dark">
        <div className="container-site">
          <SectionHeader site={site} id="videos" heading={heading} tone="dark" align="center" />
          <div className={cn("grid gap-4", rest.length > 0 && "lg:grid-cols-[1.55fr_1fr]")}>
            {lead ? (
              <article className="group relative isolate flex min-h-[20rem] flex-col justify-end overflow-hidden rounded-media p-6 sm:min-h-[26rem] sm:p-8">
                <Media
                  image={lead.image}
                  sizes="(min-width: 1024px) 46rem, 100vw"
                  className="absolute inset-0 -z-10"
                  imageClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/20 to-black/10" />
                <div className="flex items-end justify-between gap-6 text-white">
                  <div>
                    {lead.date ? (
                      <p className="flex items-center gap-2 text-[0.72rem] font-bold tracking-[0.12em] uppercase">
                        <Icon name="calendar" className="size-4" />
                        {lead.date}
                      </p>
                    ) : null}
                    <h3 className="mt-2 max-w-md text-2xl leading-[1.12] font-extrabold tracking-[-0.02em] sm:text-[1.9rem]">
                      <VideoLink site={site} video={lead}>
                        {lead.title}
                      </VideoLink>
                    </h3>
                  </div>
                  <PlayBadge className="size-14 shrink-0 rounded-chip transition-transform group-hover:scale-110 sm:size-16" />
                </div>
              </article>
            ) : null}
            {rest.length ? (
              <ul className="grid grid-cols-2 gap-4">
                {rest.map((video) => (
                  <li key={video.href + video.title} className="group relative isolate flex aspect-square flex-col justify-end overflow-hidden rounded-media p-4">
                    <Media image={video.image} sizes="(min-width: 1024px) 14rem, 50vw" className="absolute inset-0 -z-10" />
                    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/25 to-black/20" />
                    <PlayBadge className="absolute top-1/2 left-1/2 size-11 rounded-chip -translate-x-1/2 -translate-y-1/2 transition-transform group-hover:scale-110" />
                    <h3 className="line-clamp-2 text-sm leading-snug font-bold text-white">
                      <VideoLink site={site} video={video}>
                        {video.title}
                      </VideoLink>
                    </h3>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          {videos.channel || site.navigation.cta ? (
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              {site.navigation.cta ? <CtaButton site={site} cta={site.navigation.cta} tone="dark" /> : null}
              {videos.channel ? <CtaButton site={site} cta={videos.channel} variant="secondary" tone="dark" /> : null}
            </div>
          ) : null}
        </div>
      </Section>
    );
  }

  const s = cardStyles[t];
  const onDark = s.tone === "dark";
  return (
    <Section site={site} id="videos" tone={s.tone}>
      <div className="container-site">
        <SectionHeader
          site={site}
          id="videos"
          heading={heading}
          index={index}
          tone={s.tone}
          aside={videos.channel ? <CtaButton site={site} cta={videos.channel} variant="secondary" tone={onDark ? "dark" : "light"} /> : null}
        />
        <ul className={cn("grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3", t === "minimal" && "lg:ml-[25%] lg:grid-cols-2")}>
          {items.map((video) => (
            <li key={video.href + video.title} className="group relative">
              <div className="relative">
                <Media image={video.image} aspect="aspect-video" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className={s.media} />
                <PlayBadge className="absolute top-1/2 left-1/2 size-14 -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform group-hover:scale-110" />
              </div>
              {video.date ? <p className={cn("mt-4", s.meta)}>{video.date}</p> : null}
              <h3 className={cn(video.date ? "mt-1.5" : "mt-4", s.title)}>
                <VideoLink site={site} video={video} className="group-hover:underline group-hover:underline-offset-4">
                  {video.title}
                </VideoLink>
              </h3>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

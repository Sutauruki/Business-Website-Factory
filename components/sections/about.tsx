import { buttonClass } from "@/components/ui/button";
import { Media } from "@/components/ui/media";
import { RichTitle } from "@/components/ui/rich-title";
import { Section, SectionHeader } from "@/components/ui/section";
import { SmartLink } from "@/components/ui/smart-link";
import { pageHref } from "@/lib/links";
import { cn } from "@/lib/utils";
import { ArrowLink, CheckList, type SectionProps } from "./shared";

export function AboutSection({ site, index, context = "home" }: SectionProps) {
  const about = site.content.about;
  if (!about) return null;
  const t = site.template.id;
  const more = context === "home" ? pageHref(site, "about") : null;
  const year = site.business.foundedYear;

  if (t === "editorial") {
    const [lead, ...rest] = about.body;
    return (
      <Section site={site} id="about">
        <div className="container-site">
          <SectionHeader site={site} id="about" heading={{ eyebrow: about.eyebrow, title: about.title }} index={index} />
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <figure className="lg:col-span-5">
              <Media image={about.image} aspect="aspect-[4/5]" sizes="(min-width: 1024px) 40vw, 100vw" decorative />
              <figcaption className="mt-3 text-sm text-muted italic">{about.image.alt}</figcaption>
            </figure>
            <div className="lg:col-span-6 lg:col-start-7">
              {lead ? (
                <p className="font-display text-[1.45rem] leading-[1.45] font-light first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-display first-letter:text-[4.6rem] first-letter:leading-[0.8] first-letter:text-primary sm:text-[1.6rem]">
                  {lead}
                </p>
              ) : null}
              <div className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-muted">
                {rest.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {about.highlights?.length ? (
                <ul className="mt-10 border-t border-line">
                  {about.highlights.map((item) => (
                    <li key={item} className="border-b border-line py-4 text-[0.95rem]">
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
              {more ? (
                <ArrowLink href={more} className="mt-10 text-[0.78rem] tracking-[0.16em] uppercase">
                  Our story
                </ArrowLink>
              ) : null}
            </div>
          </div>
        </div>
      </Section>
    );
  }

  if (t === "minimal") {
    return (
      <Section site={site} id="about">
        <div className="container-site">
          <SectionHeader site={site} id="about" heading={{ eyebrow: about.eyebrow, title: about.title }} />
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 text-lg leading-relaxed text-muted lg:col-span-6 lg:col-start-4">
              {about.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {more ? (
                <ArrowLink href={more} className="text-base text-fg">
                  More about us
                </ArrowLink>
              ) : null}
            </div>
            {about.highlights?.length ? (
              <ul className="space-y-3 text-sm lg:col-span-3">
                {about.highlights.map((item) => (
                  <li key={item} className="border-t border-line pt-3">
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-9 lg:col-start-4">
              <Media image={about.image} aspect="aspect-[4/3]" sizes="(min-width: 1024px) 35vw, (min-width: 640px) 50vw, 100vw" className="rounded-media" />
              {about.secondaryImage ? (
                <Media
                  image={about.secondaryImage}
                  aspect="aspect-[4/3]"
                  sizes="(min-width: 1024px) 35vw, (min-width: 640px) 50vw, 100vw"
                  className="rounded-media"
                />
              ) : null}
            </div>
          </div>
        </div>
      </Section>
    );
  }

  if (t === "bold") {
    return (
      <Section site={site} id="about" tone="surface">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader site={site} id="about" heading={{ eyebrow: about.eyebrow, title: about.title }} className="mb-6 sm:mb-8" />
            <div className="space-y-4 text-lg leading-relaxed text-muted">
              {about.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {about.highlights?.length ? (
              <ul className="mt-8 flex flex-wrap gap-3">
                {about.highlights.map((item) => (
                  <li key={item} className="rounded-chip border-2 border-ink bg-bg px-4 py-2 text-sm font-bold">
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
            {more ? (
              <ArrowLink href={more} className="mt-8 text-lg font-bold">
                Read our story
              </ArrowLink>
            ) : null}
          </div>
          <div className="relative pr-3 pb-3 sm:pr-4 sm:pb-4">
            <div aria-hidden="true" className="absolute inset-0 top-4 left-4 rounded-media bg-primary" />
            <Media
              image={about.image}
              aspect="aspect-[4/3]"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="relative rounded-media border-2 border-ink"
            />
          </div>
        </div>
      </Section>
    );
  }

  if (t === "worship") {
    const [lead, ...rest] = about.body;
    const images = [about.secondaryImage, about.image].filter((image) => image !== undefined);
    return (
      <Section site={site} id="about" tone="dark">
        <div className="container-site">
          <SectionHeader site={site} id="about" heading={{ eyebrow: about.eyebrow, title: about.title, intro: lead }} tone="dark" align="center" />
          {rest.length ? (
            <div className="mx-auto -mt-6 mb-12 max-w-xl space-y-4 text-center leading-relaxed text-ink-fg/75">
              {rest.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ) : null}
          <div className={cn("mx-auto grid max-w-5xl items-end gap-5", images.length > 1 && "sm:grid-cols-2")}>
            {images.map((image, i) => (
              <Media
                key={image.src + i}
                image={image}
                aspect={images.length > 1 ? "aspect-[4/5]" : "aspect-[16/9]"}
                sizes="(min-width: 1024px) 32rem, (min-width: 640px) 50vw, 100vw"
                className={cn("rounded-media", images.length > 1 && i === 0 && "sm:mb-16")}
              />
            ))}
          </div>
          {about.highlights?.length ? (
            <ul className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-3">
              {about.highlights.map((item) => (
                <li key={item} className="rounded-chip border border-ink-fg/25 px-4 py-2 text-sm font-semibold">
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
          {more ? (
            <div className="mt-12 text-center">
              <SmartLink href={more} className={buttonClass(t, "primary", "dark")}>
                Our story
              </SmartLink>
            </div>
          ) : null}
        </div>
      </Section>
    );
  }

  if (t === "luxury") {
    return (
      <Section site={site} id="about" tone="dark">
        <div className="container-site grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="relative lg:col-span-6">
            <Media image={about.image} aspect="aspect-[4/5]" sizes="(min-width: 1024px) 45vw, 100vw" className="w-[85%]" />
            {about.secondaryImage ? (
              <Media
                image={about.secondaryImage}
                aspect="aspect-square"
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="absolute right-0 -bottom-10 w-[48%] border-[6px] border-ink"
              />
            ) : null}
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <SectionHeader site={site} id="about" heading={{ eyebrow: about.eyebrow, title: about.title }} tone="dark" className="mb-8 sm:mb-10" />
            <div className="space-y-5 leading-[1.9] font-light text-ink-fg/75">
              {about.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {about.highlights?.length ? (
              <ul className="mt-10 grid gap-4 sm:grid-cols-2">
                {about.highlights.map((item) => (
                  <li key={item} className="border-t border-accent/50 pt-4 text-sm tracking-wide text-ink-fg/90">
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
            {more ? (
              <ArrowLink href={more} className="mt-10 text-[0.72rem] tracking-[0.28em] text-ink-fg uppercase">
                Discover more
              </ArrowLink>
            ) : null}
          </div>
        </div>
      </Section>
    );
  }

  // modern
  return (
    <Section site={site} id="about">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <Media image={about.image} aspect="aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]" sizes="(min-width: 1024px) 45vw, 100vw" className="rounded-media" />
          {year || about.highlights?.[0] ? (
            <div className="absolute right-4 bottom-4 left-4 rounded-card bg-bg/95 p-5 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.25)] backdrop-blur-sm sm:right-auto sm:max-w-xs">
              <p className="font-display text-2xl font-bold text-primary">{year ? `Since ${year}` : about.highlights?.[0]}</p>
              <p className="mt-1 text-sm text-muted">{site.business.tagline}</p>
            </div>
          ) : null}
        </div>
        <div>
          {about.eyebrow ? <p className="mb-4 text-sm font-semibold text-primary">{about.eyebrow}</p> : null}
          <h2 id="about-title" className="text-[2rem] leading-[1.1] font-bold tracking-[-0.025em] sm:text-[2.6rem]">
            <RichTitle text={about.title} template={t} />
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            {about.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {about.highlights?.length ? (
            <CheckList
              items={about.highlights}
              className={cn("mt-8 sm:grid-cols-2")}
              iconClassName="text-primary"
            />
          ) : null}
          {more ? (
            <ArrowLink href={more} className="mt-8 text-primary">
              More about us
            </ArrowLink>
          ) : null}
        </div>
      </div>
    </Section>
  );
}

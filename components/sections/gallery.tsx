import { Media } from "@/components/ui/media";
import { Section, SectionHeader } from "@/components/ui/section";
import { pageHref } from "@/lib/links";
import { cn } from "@/lib/utils";
import { ArrowLink, type SectionProps } from "./shared";

/** Home page shows a curated preview; the gallery page shows everything. */
const HOME_LIMIT = 6;

export function GallerySection({ site, index, context = "home" }: SectionProps) {
  const gallery = site.content.gallery;
  if (!gallery) return null;
  const t = site.template.id;
  const all = context === "page" ? undefined : pageHref(site, "gallery");
  const images = context === "page" ? gallery.images : gallery.images.slice(0, HOME_LIMIT);
  const heading = { eyebrow: gallery.eyebrow, title: gallery.title, intro: gallery.intro };
  const viewAll = all && gallery.images.length > 0 ? all : null;

  if (t === "editorial") {
    // An asymmetric magazine grid: alternating wide and tall frames.
    const pattern = [
      "sm:col-span-7 aspect-[4/3]",
      "sm:col-span-5 aspect-[4/5]",
      "sm:col-span-4 aspect-[4/5]",
      "sm:col-span-8 aspect-[16/10]",
      "sm:col-span-6 aspect-[4/3]",
      "sm:col-span-6 aspect-[4/3]",
    ];
    return (
      <Section site={site} id="gallery">
        <div className="container-site">
          <SectionHeader site={site} id="gallery" heading={heading} index={index} aside={viewAll ? <ArrowLink href={viewAll}>View gallery</ArrowLink> : null} />
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-12">
            {images.map((image, i) => (
              <li key={image.src + i} className={cn("col-span-12", pattern[i % pattern.length].split(" ")[0])}>
                <figure>
                  <Media image={image} aspect={pattern[i % pattern.length].split(" ")[1]} sizes="(min-width: 640px) 60vw, 100vw" decorative />
                  <figcaption className="mt-3 text-sm text-muted italic">{image.alt}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    );
  }

  if (t === "minimal") {
    return (
      <Section site={site} id="gallery">
        <div className="container-site">
          <SectionHeader site={site} id="gallery" heading={heading} aside={viewAll ? <ArrowLink href={viewAll}>View all</ArrowLink> : null} />
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {images.map((image, i) => (
              <li key={image.src + i}>
                <Media image={image} aspect="aspect-[4/3]" sizes="(min-width: 1024px) 33vw, 50vw" className="rounded-media" />
              </li>
            ))}
          </ul>
        </div>
      </Section>
    );
  }

  if (t === "bold") {
    return (
      <Section site={site} id="gallery">
        <div className="container-site">
          <SectionHeader site={site} id="gallery" heading={heading} aside={viewAll ? <ArrowLink href={viewAll} className="text-lg font-bold">See more photos</ArrowLink> : null} />
        </div>
        <ul className="no-scrollbar relative flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:px-8 lg:container-site lg:grid lg:grid-cols-3 lg:overflow-visible">
          {images.map((image, i) => (
            <li key={image.src + i} className="w-[78%] shrink-0 snap-start sm:w-[45%] lg:w-auto">
              <Media image={image} aspect="aspect-square" sizes="(min-width: 1024px) 33vw, 80vw" className="rounded-card border-2 border-ink" />
            </li>
          ))}
        </ul>
      </Section>
    );
  }

  if (t === "luxury") {
    const spans = ["col-span-2 row-span-2", "", "", "", "", "col-span-2"];
    return (
      <Section site={site} id="gallery" tone="dark" className="pb-0 sm:pb-0 lg:pb-0">
        <div className="container-site">
          <SectionHeader site={site} id="gallery" heading={heading} tone="dark" align="center" />
        </div>
        <ul className="grid auto-rows-[44vw] grid-cols-2 gap-1 sm:auto-rows-[24vw] md:grid-cols-4 lg:auto-rows-[19vw]">
          {images.map((image, i) => (
            <li key={image.src + i} className={cn("group relative", context === "home" ? spans[i % spans.length] : i % 5 === 0 && "col-span-2 row-span-2")}>
              <Media
                image={image}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="absolute inset-0"
                imageClassName="transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </li>
          ))}
        </ul>
        {viewAll ? (
          <div className="py-12 text-center">
            <ArrowLink href={viewAll} className="text-[0.72rem] tracking-[0.28em] uppercase">
              View the full gallery
            </ArrowLink>
          </div>
        ) : null}
      </Section>
    );
  }

  return (
    <Section site={site} id="gallery">
      <div className="container-site">
        <SectionHeader site={site} id="gallery" heading={heading} aside={viewAll ? <ArrowLink href={viewAll} className="text-primary">View gallery</ArrowLink> : null} />
        <ul className="grid auto-rows-[38vw] grid-cols-2 gap-3 sm:auto-rows-[28vw] sm:gap-4 md:grid-cols-3 md:auto-rows-[18vw] lg:auto-rows-[15rem]">
          {images.map((image, i) => (
            <li key={image.src + i} className={cn("relative", i === 0 && "col-span-2 row-span-2")}>
              <Media image={image} sizes={i === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 50vw"} className="absolute inset-0 rounded-media" />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

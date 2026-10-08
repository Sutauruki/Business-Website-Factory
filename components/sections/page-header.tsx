/**
 * Header band for inner pages (About, Services, Gallery, Contact) with
 * breadcrumbs. Styled per template.
 */
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Media } from "@/components/ui/media";
import { RichTitle } from "@/components/ui/rich-title";
import { ScriptEyebrow } from "@/components/ui/section";
import type { ResolvedSite } from "@/lib/resolve-site";
import type { ImageAsset } from "@/lib/types";

interface PageHeaderProps {
  site: ResolvedSite;
  /** Short page name used in the breadcrumb, e.g. "Services". */
  name: string;
  path: string;
  title: string;
  intro?: string;
  image?: ImageAsset;
}

export function PageHeader({ site, name, path, title, intro, image }: PageHeaderProps) {
  const t = site.template.id;

  if (t === "luxury" && site.version.id === "heritage") {
    // A framed photo card with the title centred on it, like the hero.
    return (
      <header className="px-3 pt-3 sm:px-6">
        <div data-tone="dark" className="relative isolate mx-auto flex min-h-[22rem] max-w-[96rem] items-center justify-center overflow-hidden rounded-[1.75rem] text-center text-white sm:min-h-[26rem]">
          {image ? <Media image={image} sizes="100vw" decorative priority className="absolute inset-0 -z-20" /> : null}
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#2a1c12]/55" />
          <div className="container-site py-16">
            <Breadcrumbs site={site} current={name} path={path} className="flex justify-center text-xs tracking-[0.2em] text-white/80 uppercase" />
            <h1 className="mx-auto mt-5 max-w-4xl font-display text-[2.6rem] leading-[1.08] sm:text-6xl">
              <RichTitle text={title} template={t} tone="dark" />
            </h1>
            {intro ? <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/85">{intro}</p> : null}
          </div>
        </div>
      </header>
    );
  }

  if (t === "luxury" && (site.version.id === "noir" || site.version.id === "atelier")) {
    const noir = site.version.id === "noir";
    return (
      <header data-tone="dark" className="bg-bg text-fg">
        <div className={noir ? "container-site pt-14 pb-16 text-center sm:pt-20 sm:pb-20" : "container-site pt-14 pb-16 sm:pt-20 sm:pb-20"}>
          <Breadcrumbs site={site} current={name} path={path} className={noir ? "flex justify-center text-sm text-muted" : "text-xs tracking-[0.3em] text-accent uppercase"} />
          <h1
            className={
              noir
                ? "mx-auto mt-6 max-w-4xl font-display text-[2.4rem] leading-[1.08] font-normal tracking-[-0.04em] sm:text-6xl"
                : "mt-6 max-w-4xl font-display text-[2.8rem] leading-[1] font-semibold tracking-[-0.03em] sm:text-7xl"
            }
          >
            <RichTitle text={title} template={t} tone="dark" />
          </h1>
          {intro ? <p className={noir ? "mx-auto mt-5 max-w-lg leading-relaxed text-muted" : "mt-6 max-w-xl leading-relaxed text-muted"}>{intro}</p> : null}
        </div>
        {image ? (
          <div className="container-site">
            <Media image={image} aspect="aspect-[16/7]" sizes="100vw" decorative priority className={noir ? "rounded-media" : ""} />
          </div>
        ) : null}
      </header>
    );
  }

  if (t === "luxury") {
    return (
      <header data-tone="dark" className="relative isolate overflow-hidden bg-ink text-ink-fg">
        {image ? <Media image={image} sizes="100vw" decorative priority className="absolute inset-0 -z-10" imageClassName="opacity-40" /> : null}
        <div className="container-site pt-40 pb-20 text-center sm:pt-48 sm:pb-28">
          <Breadcrumbs site={site} current={name} path={path} className="flex justify-center text-[0.68rem] tracking-[0.28em] uppercase" />
          <h1 className="mx-auto mt-8 max-w-4xl font-display text-5xl leading-[1.02] font-light sm:text-7xl">
            <RichTitle text={title} template={t} tone="dark" />
          </h1>
          {intro ? <p className="mx-auto mt-6 max-w-xl leading-[1.9] font-light text-ink-fg/80">{intro}</p> : null}
        </div>
      </header>
    );
  }

  if (t === "worship") {
    return (
      <header data-tone="dark" className="tex-grunge text-ink-fg">
        <div className="container-site grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.25fr_1fr] lg:py-24">
          <div>
            <Breadcrumbs site={site} current={name} path={path} className="text-sm font-semibold text-ink-fg/75" />
            <ScriptEyebrow className="mt-8">{name}</ScriptEyebrow>
            <h1 className="max-w-3xl text-[2.8rem] leading-[1.02] font-extrabold tracking-[-0.04em] sm:text-7xl">
              <RichTitle text={title} template={t} tone="dark" />
            </h1>
            {intro ? <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-fg/75">{intro}</p> : null}
          </div>
          {image ? (
            <Media image={image} aspect="aspect-[4/3]" sizes="(min-width: 1024px) 34rem, 100vw" priority decorative className="hidden rounded-media lg:block" />
          ) : null}
        </div>
      </header>
    );
  }

  if (t === "editorial") {
    return (
      <header className="container-site pt-12 pb-14 sm:pt-16 sm:pb-20">
        <Breadcrumbs site={site} current={name} path={path} className="text-[0.72rem] tracking-[0.14em] uppercase" />
        <div className="mt-10 grid gap-8 border-t border-fg pt-10 lg:grid-cols-12">
          <h1 className="font-display text-5xl leading-[0.98] font-light tracking-[-0.03em] sm:text-7xl lg:col-span-8 lg:text-[5.5rem]">
            <RichTitle text={title} template={t} />
          </h1>
          {intro ? <p className="self-end text-lg leading-relaxed text-muted lg:col-span-4">{intro}</p> : null}
        </div>
      </header>
    );
  }

  if (t === "minimal") {
    return (
      <header className="container-site pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="grid gap-6 lg:grid-cols-12">
          <Breadcrumbs site={site} current={name} path={path} className="text-muted lg:col-span-3" />
          <div className="lg:col-span-9">
            <h1 className="max-w-3xl text-4xl leading-[1.05] font-medium tracking-[-0.04em] sm:text-6xl">
              <RichTitle text={title} template={t} />
            </h1>
            {intro ? <p className="mt-6 max-w-2xl text-lg text-muted">{intro}</p> : null}
          </div>
        </div>
      </header>
    );
  }

  if (t === "bold") {
    return (
      <header data-tone="dark" className="bg-ink text-ink-fg">
        <div className="container-site py-14 sm:py-20">
          <Breadcrumbs site={site} current={name} path={path} className="font-semibold text-ink-fg/80" />
          <h1 className="mt-6 max-w-4xl text-[2.8rem] leading-[0.95] font-extrabold tracking-[-0.04em] sm:text-7xl">
            <RichTitle text={title} template={t} tone="dark" />
          </h1>
          {intro ? <p className="mt-6 max-w-2xl text-lg text-ink-fg/80">{intro}</p> : null}
        </div>
      </header>
    );
  }

  return (
    <header className="bg-surface">
      <div className="container-site py-14 sm:py-20">
        <Breadcrumbs site={site} current={name} path={path} className="text-muted" />
        <h1 className="mt-5 max-w-3xl text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-[3.5rem]">
          <RichTitle text={title} template={t} />
        </h1>
        {intro ? <p className="mt-5 max-w-2xl text-lg text-muted">{intro}</p> : null}
      </div>
    </header>
  );
}

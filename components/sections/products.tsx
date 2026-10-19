import { buttonClass, FlowLabel } from "@/components/ui/button";
import { WhatsAppMark } from "@/components/ui/icon";
import { Media } from "@/components/ui/media";
import { Section, SectionHeader } from "@/components/ui/section";
import { SmartLink } from "@/components/ui/smart-link";
import { orderAttr, productOrder } from "@/lib/commerce";
import { sitePath, whatsappHref } from "@/lib/links";
import type { ResolvedSite } from "@/lib/resolve-site";
import type { ProductItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import type { SectionProps } from "./shared";

/** WhatsApp order link, plus the data the checkout flow needs (see lib/commerce.ts). */
function orderLink(site: ResolvedSite, item: ProductItem) {
  const wa = whatsappHref(site, item.whatsappMessage ?? `Hello, I'd like to order ${item.name}${item.price ? ` (${item.price})` : ""}.`);
  const attr = orderAttr(productOrder(item));
  return wa ? { href: wa, external: true, attr } : { href: sitePath(site, "/#contact"), external: false, attr };
}

const sizes2up = "(min-width: 1024px) 25vw, 50vw";

export function ProductsSection({ site, index }: SectionProps) {
  const products = site.content.products;
  if (!products) return null;
  const t = site.template.id;
  const label = products.orderLabel ?? "Order";
  const payLabel = site.commerce?.addLabel ?? "Add to bag";
  const heading = { eyebrow: products.eyebrow, title: products.title, intro: products.intro };

  if (t === "editorial" && site.version.id === "folio") {
    // A lookbook: tall photos, a look number and an italic Didone name.
    return (
      <Section site={site} id="products">
        <div className="container-site">
          <SectionHeader site={site} id="products" heading={heading} index={index} />
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
            {products.items.map((item, i) => {
              const link = orderLink(site, item);
              return (
                <li key={item.name} className={cn("group", i % 4 === 1 && "lg:mt-16", i % 4 === 3 && "lg:mt-8")}>
                  <Media image={item.image} aspect="aspect-[3/4]" sizes="(min-width: 1024px) 25vw, 50vw" imageClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
                  <p className="mt-4 text-[0.68rem] tracking-[0.3em] text-muted uppercase">
                    Look {String(i + 1).padStart(2, "0")}
                    {item.tag ? ` · ${item.tag}` : ""}
                  </p>
                  <h3 className="mt-1 font-display text-2xl leading-tight italic">{item.name}</h3>
                  <div className="mt-2 flex items-baseline justify-between gap-3 text-sm">
                    <span>{item.price}</span>
                    <SmartLink
                      href={link.href}
                      external={link.external}
                      {...link.attr}
                      className="text-[0.68rem] tracking-[0.25em] uppercase underline underline-offset-4 hover:text-primary"
                    >
                      <FlowLabel whatsapp={label} pay={payLabel} />
                      <span className="sr-only"> {item.name}</span>
                    </SmartLink>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>
    );
  }

  if (t === "editorial") {
    return (
      <Section site={site} id="products" tone="surface">
        <div className="container-site">
          <SectionHeader site={site} id="products" heading={heading} index={index} />
          <ul className={cn("grid gap-x-6 gap-y-12 sm:grid-cols-2", products.items.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
            {products.items.map((item) => {
              const link = orderLink(site, item);
              return (
                <li key={item.name}>
                  <Media image={item.image} aspect="aspect-[3/4]" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                  <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-line pb-3">
                    <h3 className="font-display text-xl font-light">{item.name}</h3>
                    {item.price ? <span className="shrink-0 font-display">{item.price}</span> : null}
                  </div>
                  {item.description ? <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p> : null}
                  <SmartLink
                    href={link.href}
                    external={link.external}
                    {...link.attr}
                    className="mt-4 inline-block text-[0.72rem] font-semibold tracking-[0.16em] uppercase underline-offset-4 hover:underline"
                  >
                    <FlowLabel whatsapp={label} pay={payLabel} />
                    <span className="sr-only"> {item.name}</span>
                  </SmartLink>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>
    );
  }

  if (t === "minimal") {
    return (
      <Section site={site} id="products">
        <div className="container-site">
          <SectionHeader site={site} id="products" heading={heading} />
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
            {products.items.map((item) => {
              const link = orderLink(site, item);
              return (
                <li key={item.name} className="group">
                  <SmartLink href={link.href} external={link.external}
                    {...link.attr} className="block">
                    <Media image={item.image} aspect="aspect-[4/5]" sizes={sizes2up} className="rounded-media" />
                    <div className="mt-3 flex items-baseline justify-between gap-3 text-sm">
                      <h3 className="font-medium">{item.name}</h3>
                      {item.price ? <span className="shrink-0 text-muted">{item.price}</span> : null}
                    </div>
                    <span className="mt-1 block text-xs text-muted underline-offset-4 group-hover:underline">
                      <FlowLabel whatsapp={label} pay={payLabel} />
                      <span className="sr-only"> {item.name}</span>
                    </span>
                  </SmartLink>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>
    );
  }

  if (t === "bold") {
    return (
      <Section site={site} id="products" tone="surface">
        <div className="container-site">
          <SectionHeader site={site} id="products" heading={heading} />
          <ul className="grid grid-cols-1 gap-5 min-[420px]:grid-cols-2 lg:grid-cols-4">
            {products.items.map((item) => {
              const link = orderLink(site, item);
              return (
                <li key={item.name} className="flex flex-col overflow-hidden rounded-card border-2 border-ink bg-bg">
                  <div className="relative">
                    <Media image={item.image} aspect="aspect-square" sizes={sizes2up} />
                    {item.tag ? (
                      <span className="absolute top-3 left-3 rounded-chip bg-accent px-2.5 py-1 text-xs font-bold text-accent-fg">{item.tag}</span>
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col border-t-2 border-ink p-4 sm:p-5">
                    <h3 className="text-lg leading-tight font-extrabold">{item.name}</h3>
                    {item.description ? <p className="mt-1.5 flex-1 text-sm text-muted">{item.description}</p> : <div className="flex-1" />}
                    {item.price ? <p className="mt-3 font-display text-2xl font-extrabold text-primary">{item.price}</p> : null}
                    <SmartLink
                      href={link.href}
                      external={link.external}
                    {...link.attr}
                      className={cn(buttonClass("bold", "primary", "light"), "mt-4 h-11 w-full text-sm shadow-[3px_3px_0_0_var(--brand-ink)]")}
                    >
                      <FlowLabel
                        whatsapp={
                          <>
                            {link.external ? <WhatsAppMark className="size-4" /> : null}
                            {label}
                          </>
                        }
                        pay={payLabel}
                      />
                      <span className="sr-only"> {item.name}</span>
                    </SmartLink>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>
    );
  }

  if (t === "luxury" && site.version.id === "heritage") {
    // A framed menu card: two columns of dishes with a price tag and an order link.
    const half = Math.ceil(products.items.length / 2);
    const columns = [products.items.slice(0, half), products.items.slice(half)].filter((col) => col.length);
    return (
      <Section site={site} id="products">
        <div className="container-site">
          <SectionHeader site={site} id="products" heading={heading} />
          <div className="grid gap-6 lg:grid-cols-2">
            {columns.map((items, col) => (
              <div key={col} className="rounded-[1.25rem] bg-bg p-3 shadow-[0_18px_40px_-26px_rgba(59,42,29,0.55)] ring-1 ring-line">
                <ul className="h-full rounded-[0.9rem] border border-accent/70 px-5 py-2 sm:px-7">
                  {items.map((item) => {
                    const link = orderLink(site, item);
                    return (
                      <li key={item.name} className="border-b border-dashed border-line py-5 last:border-b-0">
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="font-display text-lg leading-snug">
                            {item.name}
                            {item.tag ? <span className="ml-2 inline-block rounded-sm bg-accent px-1.5 py-0.5 align-middle font-sans text-[0.65rem] text-accent-fg">{item.tag}</span> : null}
                          </h3>
                          {item.price ? <span className="shrink-0 rounded-sm border border-accent/70 px-2 py-0.5 text-xs text-accent tabular-nums">{item.price}</span> : null}
                        </div>
                        {item.description ? <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.description}</p> : null}
                        <SmartLink
                          href={link.href}
                          external={link.external}
                          {...link.attr}
                          className="mt-2 inline-block text-[0.8rem] text-accent underline-offset-4 hover:underline"
                        >
                          <FlowLabel whatsapp={label} pay={payLabel} />
                          <span className="sr-only"> {item.name}</span>
                        </SmartLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>
    );
  }

  if (t === "luxury") {
    return (
      <Section site={site} id="products" tone="dark">
        <div className="container-site">
          <SectionHeader site={site} id="products" heading={heading} tone="dark" />
        </div>
        <ul className="no-scrollbar relative flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8 lg:container-site lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible">
          {products.items.map((item) => {
            const link = orderLink(site, item);
            return (
              <li key={item.name} className="w-[72%] shrink-0 snap-start sm:w-[42%] lg:w-auto">
                <Media image={item.image} aspect="aspect-[2/3]" sizes="(min-width: 1024px) 25vw, 70vw" />
                <h3 className="mt-5 font-display text-2xl font-light">{item.name}</h3>
                <div className="mt-2 flex items-center justify-between gap-4 text-[0.7rem] tracking-[0.24em] uppercase">
                  <span className="text-ink-fg/85">{item.price}</span>
                  <SmartLink href={link.href} external={link.external}
                    {...link.attr} className="text-accent underline-offset-8 hover:underline">
                    <FlowLabel whatsapp={label} pay={payLabel} />
                    <span className="sr-only"> {item.name}</span>
                  </SmartLink>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>
    );
  }

  return (
    <Section site={site} id="products">
      <div className="container-site">
        <SectionHeader site={site} id="products" heading={heading} />
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {products.items.map((item) => {
            const link = orderLink(site, item);
            return (
              <li key={item.name} className="group flex flex-col">
                <div className="relative">
                  <Media
                    image={item.image}
                    aspect="aspect-square"
                    sizes={sizes2up}
                    className="rounded-card"
                    imageClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  {item.tag ? (
                    <span className="absolute top-3 left-3 rounded-btn bg-bg px-3 py-1 text-xs font-semibold">{item.tag}</span>
                  ) : null}
                </div>
                <h3 className="mt-4 font-semibold">{item.name}</h3>
                {item.description ? <p className="mt-1 line-clamp-2 flex-1 text-sm text-muted">{item.description}</p> : <div className="flex-1" />}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  {item.price ? <span className="font-bold">{item.price}</span> : <span />}
                  <SmartLink
                    href={link.href}
                    external={link.external}
                    {...link.attr}
                    className="inline-flex h-9 items-center gap-1.5 rounded-btn bg-primary px-4 text-sm font-semibold text-primary-fg hover:opacity-90"
                  >
                    <FlowLabel whatsapp={label} pay={payLabel} />
                    <span className="sr-only"> {item.name}</span>
                  </SmartLink>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

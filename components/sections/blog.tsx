import { buttonClass } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Media } from "@/components/ui/media";
import { Section, SectionHeader } from "@/components/ui/section";
import { SmartLink } from "@/components/ui/smart-link";
import { resolveHref } from "@/lib/links";
import type { ResolvedSite } from "@/lib/resolve-site";
import type { BlogPost } from "@/lib/types";
import { cn } from "@/lib/utils";
import type { SectionProps } from "./shared";

/** Wraps a post title in a link when the post has an href. */
function PostTitle({ site, post, className }: { site: ResolvedSite; post: BlogPost; className?: string }) {
  if (!post.href) return <h3 className={className}>{post.title}</h3>;
  const link = resolveHref(site, post.href);
  return (
    <h3 className={className}>
      <SmartLink href={link.href} external={link.external} className="after:absolute after:inset-0 hover:underline hover:underline-offset-4">
        {post.title}
      </SmartLink>
    </h3>
  );
}

/** "Category —— Date" line used by the Worship layout. */
function PostMeta({ post }: { post: BlogPost }) {
  return (
    <p className="flex items-center gap-3 text-[0.72rem] font-bold tracking-[0.12em] text-muted uppercase">
      {post.category ? (
        <>
          <span>{post.category}</span>
          <span aria-hidden="true" className="h-px w-6 bg-current opacity-60" />
        </>
      ) : null}
      <span>{post.date}</span>
    </p>
  );
}

export function BlogSection({ site, index }: SectionProps) {
  const blog = site.content.blog;
  if (!blog) return null;
  const t = site.template.id;
  const heading = { eyebrow: blog.eyebrow, title: blog.title, intro: blog.intro };
  const posts = blog.posts.slice(0, 3);

  if (t === "editorial") {
    const [lead, ...rest] = posts;
    return (
      <Section site={site} id="blog">
        <div className="container-site">
          <SectionHeader site={site} id="blog" heading={heading} index={index} />
          <div className="grid gap-12 lg:grid-cols-12">
            {lead ? (
              <article className="relative lg:col-span-7">
                <Media image={lead.image} aspect="aspect-[16/10]" sizes="(min-width: 1024px) 55vw, 100vw" />
                <p className="mt-5 text-[0.72rem] tracking-[0.16em] text-muted uppercase">
                  {lead.category ? `${lead.category} · ` : ""}
                  {lead.date}
                </p>
                <PostTitle site={site} post={lead} className="mt-3 font-display text-3xl leading-tight font-light sm:text-4xl" />
                <p className="mt-4 max-w-xl leading-relaxed text-muted">{lead.excerpt}</p>
              </article>
            ) : null}
            <div className="divide-y divide-line border-y border-line lg:col-span-5">
              {rest.map((post) => (
                <article key={post.title} className="relative py-7">
                  <p className="text-[0.72rem] tracking-[0.16em] text-muted uppercase">{post.date}</p>
                  <PostTitle site={site} post={post} className="mt-2 font-display text-2xl leading-snug font-light" />
                  <p className="mt-2 text-muted">{post.excerpt}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Section>
    );
  }

  if (t === "worship") {
    const [lead, ...rest] = blog.posts.slice(0, 5);
    const leadLink = lead?.href ? resolveHref(site, lead.href) : null;
    return (
      <Section site={site} id="blog">
        <div className="container-site">
          <SectionHeader site={site} id="blog" heading={heading} />
          <div className="grid gap-12 lg:grid-cols-[1.55fr_1fr] lg:gap-14">
            {lead ? (
              <article>
                <Media image={lead.image} aspect="aspect-[16/9]" sizes="(min-width: 1024px) 46rem, 100vw" className="rounded-media" />
                <div className="mt-6">
                  <PostMeta post={lead} />
                  <h3 className="mt-3 max-w-xl text-3xl leading-[1.1] font-extrabold tracking-[-0.025em] sm:text-4xl">{lead.title}</h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-muted">{lead.excerpt}</p>
                  {leadLink ? (
                    <SmartLink href={leadLink.href} external={leadLink.external} className={cn(buttonClass(t), "mt-7")}>
                      Read more<span className="sr-only">: {lead.title}</span>
                    </SmartLink>
                  ) : null}
                </div>
              </article>
            ) : null}
            <div className="divide-y divide-line">
              {rest.map((post) => (
                <article key={post.title} className="relative py-7 first:pt-0">
                  <PostMeta post={post} />
                  <PostTitle site={site} post={post} className="mt-2.5 text-xl leading-snug font-extrabold tracking-[-0.01em]" />
                </article>
              ))}
            </div>
          </div>
        </div>
      </Section>
    );
  }

  if (t === "minimal") {
    return (
      <Section site={site} id="blog">
        <div className="container-site">
          <SectionHeader site={site} id="blog" heading={heading} />
          <ul className="lg:ml-[25%]">
            {posts.map((post) => (
              <li key={post.title} className="relative grid gap-1 border-t border-line py-6 sm:grid-cols-[10rem_1fr_auto] sm:items-baseline sm:gap-8">
                <p className="text-sm text-muted">{post.date}</p>
                <PostTitle site={site} post={post} className="text-lg font-medium" />
                {post.href ? <Icon name="arrow-up-right" className="hidden size-4 text-muted sm:block" /> : null}
              </li>
            ))}
          </ul>
        </div>
      </Section>
    );
  }

  const card = {
    modern: { article: "rounded-card border border-line bg-bg overflow-hidden", body: "p-6", media: "", title: "text-xl font-bold leading-snug", tone: "default" as const },
    bold: { article: "rounded-card border-2 border-ink bg-bg overflow-hidden", body: "p-5 border-t-2 border-ink", media: "", title: "text-xl font-extrabold leading-snug", tone: "default" as const },
    luxury: { article: "", body: "pt-6", media: "", title: "font-display text-2xl font-light leading-snug", tone: "dark" as const },
  }[t];

  return (
    <Section site={site} id="blog" tone={card.tone}>
      <div className="container-site">
        <SectionHeader site={site} id="blog" heading={heading} tone={card.tone} align={t === "luxury" ? "center" : "left"} />
        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <article key={post.title} className={cn("relative flex flex-col", card.article)}>
              <Media image={post.image} aspect={t === "luxury" ? "aspect-[4/5]" : "aspect-[16/10]"} sizes="(min-width: 768px) 33vw, 100vw" />
              <div className={cn("flex flex-1 flex-col", card.body)}>
                <p className={cn("text-sm", t === "luxury" ? "text-[0.68rem] tracking-[0.28em] text-ink-fg/75 uppercase" : "text-muted")}>
                  {t === "bold" && post.category ? (
                    <span className="mr-2 rounded-chip bg-accent px-2 py-0.5 text-xs font-bold text-accent-fg">{post.category}</span>
                  ) : null}
                  {post.date}
                </p>
                <PostTitle site={site} post={post} className={cn("mt-3", card.title)} />
                <p className={cn("mt-2 leading-relaxed", t === "luxury" ? "text-sm font-light text-ink-fg/70" : "text-muted")}>{post.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

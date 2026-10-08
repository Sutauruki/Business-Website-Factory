import { SampleNote } from "@/components/shared/sample-note";
import { Media } from "@/components/ui/media";
import { Section, SectionHeader } from "@/components/ui/section";
import type { TeamMember } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Monogram, type SectionProps } from "./shared";

function Portrait({ member, template, className, aspect = "aspect-[4/5]" }: { member: TeamMember; template: Parameters<typeof Monogram>[0]["template"]; className?: string; aspect?: string }) {
  return member.image ? (
    <Media image={member.image} aspect={aspect} sizes="(min-width: 1024px) 25vw, 50vw" className={className} />
  ) : (
    <Monogram name={member.name} template={template} className={cn(aspect, className)} />
  );
}

export function TeamSection({ site, index }: SectionProps) {
  const team = site.content.team;
  if (!team) return null;
  const t = site.template.id;
  const heading = { eyebrow: team.eyebrow, title: team.title, intro: team.intro };

  if (t === "minimal") {
    return (
      <Section site={site} id="team">
        <div className="container-site">
          <SectionHeader site={site} id="team" heading={heading} />
          <ul className="lg:ml-[25%]">
            {team.members.map((member) => (
              <li key={member.name} className="grid gap-1 border-t border-line py-6 sm:grid-cols-[1fr_1fr_2fr] sm:gap-8">
                <h3 className="font-medium">{member.name}</h3>
                <p className="text-muted">{member.role}</p>
                {member.bio ? <p className="text-sm text-muted">{member.bio}</p> : null}
              </li>
            ))}
          </ul>
          <SampleNote site={site} className="lg:ml-[25%]" />
        </div>
      </Section>
    );
  }

  if (t === "worship") {
    const feature = team.members.find((member) => member.image) ?? team.members[0];
    return (
      <Section site={site} id="team">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeader site={site} id="team" heading={heading} stacked className="mb-10 sm:mb-10" />
            <ul className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
              {team.members.map((member) => (
                <li key={member.name} className="flex items-center gap-3.5">
                  <Portrait member={member} template={t} aspect="aspect-square" className="w-14 shrink-0 rounded-full [&_span]:text-xl" />
                  <div className="min-w-0">
                    <h3 className="leading-tight font-extrabold">{member.name}</h3>
                    <p className="text-sm text-muted">{member.role}</p>
                  </div>
                </li>
              ))}
            </ul>
            {feature?.bio ? <p className="mt-8 max-w-md border-l-2 border-accent pl-4 text-muted">{feature.bio}</p> : null}
            <SampleNote site={site} />
          </div>
          {feature ? <Portrait member={feature} template={t} className="rounded-media" /> : null}
        </div>
      </Section>
    );
  }

  const styles = {
    modern: { tone: "default" as const, card: "", name: "mt-4 text-lg font-bold", role: "text-sm text-primary font-medium", media: "rounded-card" },
    editorial: { tone: "default" as const, card: "", name: "mt-4 font-display text-2xl font-light", role: "text-[0.72rem] tracking-[0.16em] uppercase text-muted mt-1", media: "" },
    bold: { tone: "surface" as const, card: "rounded-card border-2 border-ink bg-bg overflow-hidden", name: "px-4 pt-4 text-lg font-extrabold", role: "px-4 pb-4 text-sm text-muted", media: "border-b-2 border-ink" },
    luxury: { tone: "dark" as const, card: "text-center", name: "mt-5 font-display text-2xl font-light", role: "mt-1 text-[0.68rem] tracking-[0.28em] uppercase text-ink-fg/75", media: "" },
  }[t];

  return (
    <Section site={site} id="team" tone={styles.tone}>
      <div className="container-site">
        <SectionHeader
          site={site}
          id="team"
          heading={heading}
          index={index}
          tone={styles.tone}
          align={t === "luxury" ? "center" : "left"}
        />
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {team.members.map((member) => (
            <li key={member.name} className={styles.card}>
              <Portrait member={member} template={t} className={styles.media} />
              <h3 className={styles.name}>{member.name}</h3>
              <p className={styles.role}>{member.role}</p>
              {member.bio && t !== "bold" ? <p className="mt-2 text-sm leading-relaxed opacity-75">{member.bio}</p> : null}
            </li>
          ))}
        </ul>
        <SampleNote site={site} className={t === "luxury" ? "text-center" : undefined} />
      </div>
    </Section>
  );
}

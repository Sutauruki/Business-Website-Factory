import { ContactForm } from "@/components/shared/contact-form";
import { ContactList } from "@/components/shared/contact-list";
import { OpeningHoursList } from "@/components/shared/opening-hours";
import { SocialLinks } from "@/components/shared/social-links";
import { buttonClass, CtaButton } from "@/components/ui/button";
import { Icon, WhatsAppMark } from "@/components/ui/icon";
import { Section, SectionHeader } from "@/components/ui/section";
import { whatsappHref } from "@/lib/links";
import type { ResolvedSite } from "@/lib/resolve-site";
import type { TemplateId } from "@/lib/types";
import { cn, telHref } from "@/lib/utils";
import type { SectionProps } from "./shared";

/** Form styling per template, passed to the (client) form component. */
export function formClasses(template: TemplateId) {
  const button = (variant: "primary" = "primary", tone: "light" | "dark" = "light") =>
    cn(buttonClass(template, variant, tone), "disabled:opacity-50 cursor-pointer");
  switch (template) {
    case "editorial":
      return {
        label: "text-[0.72rem] font-semibold tracking-[0.16em] uppercase",
        field: "h-12 w-full border-0 border-b border-fg/35 bg-transparent px-0 text-base focus:border-fg",
        button: button(),
      };
    case "minimal":
      return {
        label: "text-sm text-muted",
        field: "h-11 w-full rounded-chip border border-line bg-bg px-3 text-base focus:border-fg/50",
        button: button(),
      };
    case "bold":
      return {
        label: "text-sm font-bold",
        field: "h-12 w-full rounded-chip border-2 border-ink bg-bg px-4 text-base font-medium",
        button: button(),
      };
    case "worship":
      return {
        label: "text-sm font-bold",
        field: "h-12 w-full border-0 border-b border-line bg-transparent px-0 text-base focus:border-fg",
        button: cn(button(), "w-full sm:w-auto"),
      };
    case "luxury":
      return {
        label: "text-[0.68rem] tracking-[0.28em] uppercase text-ink-fg/70",
        field: "h-12 w-full border-0 border-b border-ink-fg/30 bg-transparent px-0 text-base text-ink-fg focus:border-accent [&>option]:text-fg",
        button: button("primary", "dark"),
        note: "text-sm text-ink-fg/70",
      };
    default:
      return {
        label: "text-sm font-medium",
        field: "h-12 w-full rounded-card border border-line bg-bg px-4 text-base focus:border-primary",
        button: button(),
      };
  }
}

function Form({ site, className }: { site: ResolvedSite; className?: string }) {
  const contact = site.content.contact;
  return (
    <div className={className}>
      <ContactForm
        businessName={site.business.name}
        whatsappNumber={site.whatsappNumber}
        email={site.business.contact.email}
        endpoint={site.business.contact.formEndpoint}
        topics={contact?.topics}
        classes={formClasses(site.template.id)}
      />
    </div>
  );
}

export function ContactSection({ site, index }: SectionProps) {
  const contact = site.content.contact;
  if (!contact) return null;
  const t = site.template.id;
  const heading = { eyebrow: contact.eyebrow, title: contact.title, intro: contact.intro };
  const hours = site.business.openingHours;

  if (t === "editorial") {
    return (
      <Section site={site} id="contact">
        <div className="container-site">
          <SectionHeader site={site} id="contact" heading={heading} index={index} />
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-4">
              <ContactList site={site} icons={false} className="font-display text-xl font-light" />
              {hours.length ? <OpeningHoursList hours={hours} className="border-t border-line pt-6" /> : null}
              <SocialLinks site={site} className="-ml-2.5" />
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              {contact.note ? <p className="mb-8 text-muted">{contact.note}</p> : null}
              <Form site={site} />
            </div>
          </div>
        </div>
      </Section>
    );
  }

  if (t === "minimal") {
    return (
      <Section site={site} id="contact">
        <div className="container-site">
          <SectionHeader site={site} id="contact" heading={heading} />
          <div className="grid gap-12 lg:ml-[25%] lg:grid-cols-[1fr_1.6fr]">
            <div className="space-y-8 text-sm">
              <ContactList site={site} icons={false} />
              {hours.length ? <OpeningHoursList hours={hours} /> : null}
            </div>
            <div>
              {contact.note ? <p className="mb-6 text-sm text-muted">{contact.note}</p> : null}
              <Form site={site} />
            </div>
          </div>
        </div>
      </Section>
    );
  }

  if (t === "bold") {
    return (
      <Section site={site} id="contact" tone="dark">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader site={site} id="contact" heading={heading} tone="dark" className="mb-8 sm:mb-10" />
            <div className="flex flex-col gap-4 sm:flex-row">
              <CtaButton site={site} cta={{ label: "WhatsApp us", action: "whatsapp" }} tone="dark" />
              {site.business.contact.phone ? <CtaButton site={site} cta={{ label: "Call now", action: "call" }} variant="secondary" tone="dark" /> : null}
            </div>
            <ContactList site={site} className="mt-10 text-lg text-ink-fg/85" />
          </div>
          <div className="rounded-card border-2 border-ink-fg bg-bg p-6 text-fg sm:p-8">
            {contact.note ? <p className="mb-6 font-medium text-muted">{contact.note}</p> : null}
            <Form site={site} />
          </div>
        </div>
      </Section>
    );
  }

  if (t === "worship") {
    const { phone, email, address } = site.business.contact;
    const wa = whatsappHref(site);
    const circle = "inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-fg";
    const rows: { key: string; icon: React.ReactNode; label: string; value: React.ReactNode }[] = [];
    if (email) {
      rows.push({ key: "email", icon: <Icon name="mail" className="size-5" />, label: "Send us an email", value: <a href={`mailto:${email}`} className="break-all hover:underline hover:underline-offset-4">{email}</a> });
    }
    if (phone) {
      rows.push({ key: "phone", icon: <Icon name="phone" className="size-5" />, label: "Give us a call", value: <a href={telHref(phone)} className="hover:underline hover:underline-offset-4">{phone}</a> });
    }
    if (wa) {
      rows.push({
        key: "whatsapp",
        icon: <WhatsAppMark className="size-5" />,
        label: "Chat with us",
        value: (
          <a href={wa} target="_blank" rel="noopener noreferrer" className="hover:underline hover:underline-offset-4">
            WhatsApp<span className="sr-only"> (opens WhatsApp)</span>
          </a>
        ),
      });
    }
    if (address) {
      rows.push({ key: "address", icon: <Icon name="map-pin" className="size-5" />, label: "Visit us", value: <address className="not-italic whitespace-pre-line">{address}</address> });
    }
    return (
      <Section site={site} id="contact">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div>
            <SectionHeader site={site} id="contact" heading={heading} stacked className="mb-10 sm:mb-10" />
            <ul className="space-y-6">
              {rows.map((row) => (
                <li key={row.key} className="flex items-start gap-4">
                  <span className={circle}>{row.icon}</span>
                  <div className="min-w-0">
                    <p className="font-semibold text-muted">{row.label}</p>
                    <div className="text-lg font-extrabold">{row.value}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-media bg-surface p-6 shadow-[0_24px_60px_-38px_rgb(0_0_0/0.45)] sm:p-10">
            {contact.note ? <p className="mb-6 text-muted">{contact.note}</p> : null}
            <Form site={site} />
          </div>
        </div>
      </Section>
    );
  }

  if (t === "luxury") {
    return (
      <Section site={site} id="contact" tone="dark">
        <div className="container-narrow">
          <SectionHeader site={site} id="contact" heading={heading} tone="dark" align="center" />
          <Form site={site} />
          <div className="mt-16 grid gap-10 border-t border-ink-fg/15 pt-12 text-center text-sm font-light sm:grid-cols-2">
            <ContactList site={site} icons={false} className="[&_a]:justify-center [&_li]:justify-center" />
            {hours.length ? <OpeningHoursList hours={hours} className="mx-auto max-w-xs" /> : null}
          </div>
        </div>
      </Section>
    );
  }

  return (
    <Section site={site} id="contact" tone="surface">
      <div className="container-site grid gap-12 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-2">
          <SectionHeader site={site} id="contact" heading={heading} className="mb-8 sm:mb-10" />
          <ContactList site={site} className="[&_svg]:text-primary" />
          {hours.length ? (
            <div className="mt-8 border-t border-line pt-8">
              <h3 className="mb-4 text-sm font-semibold">Opening hours</h3>
              <OpeningHoursList hours={hours} />
            </div>
          ) : null}
        </div>
        <div className="rounded-media bg-bg p-6 sm:p-9 lg:col-span-3">
          {contact.note ? <p className="mb-6 text-muted">{contact.note}</p> : null}
          <Form site={site} />
        </div>
      </div>
    </Section>
  );
}

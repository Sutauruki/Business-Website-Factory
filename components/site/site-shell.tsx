/**
 * Wraps every page of a website: theme variables, structured data, skip
 * link, the template's header and footer, and the floating WhatsApp button.
 */
import { Checkout } from "@/components/commerce/checkout";
import { DemoBar } from "@/components/demo/demo-bar";
import { WhatsAppFloat } from "@/components/shared/whatsapp-float";
import { getTemplateComponents } from "@/components/templates";
import { currencyOf, orderFlow } from "@/lib/commerce";
import { buildLocalBusinessJsonLd, jsonLdScript } from "@/lib/jsonld";
import type { ResolvedSite } from "@/lib/resolve-site";
import { ThemeStyle } from "./theme-style";

export function SiteShell({ site, children }: { site: ResolvedSite; children: React.ReactNode }) {
  const { Header, Footer } = getTemplateComponents(site);
  const flow = orderFlow(site);
  return (
    <>
      <ThemeStyle site={site} />
      {!site.isDemo ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(buildLocalBusinessJsonLd(site)) }} />
      ) : null}
      <a
        href="#main"
        className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-md bg-fg px-4 py-2.5 text-sm font-semibold text-bg focus:translate-y-0"
      >
        Skip to content
      </a>
      {site.isDemo ? <DemoBar site={site} /> : null}
      <div
        className="relative"
        data-site-root
        data-flow={flow}
        data-template={site.template.id}
        data-version={site.version.id}
        data-images={site.theme.imageStyle ?? "template"}
      >
        <Header site={site} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer site={site} />
      </div>
      <WhatsAppFloat site={site} />
      {site.isDemo || flow === "checkout" ? (
        <Checkout
          businessName={site.business.name}
          configuredFlow={flow}
          isDemo={site.isDemo}
          currency={currencyOf(site)}
          collectAddress={site.commerce?.collectAddress ?? true}
          whatsappNumber={site.whatsappNumber}
          orderEmail={site.commerce?.orderEmail ?? site.business.contact.email}
          paystackKey={process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY}
        />
      ) : null}
    </>
  );
}

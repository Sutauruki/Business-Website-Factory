"use client";

/**
 * Contact form without a backend.
 *
 * - When `endpoint` is set (e.g. Formspree), the form POSTs there normally.
 * - Otherwise the message is sent through WhatsApp (or the email app when no
 *   WhatsApp number is configured), so it works on any static host.
 */
import { useId, useState } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface ContactFormProps {
  businessName: string;
  whatsappNumber: string | null;
  email?: string;
  endpoint?: string;
  topics?: string[];
  /** Class names supplied by the template so the form matches the design. */
  classes: {
    form?: string;
    label: string;
    field: string;
    button: string;
    note?: string;
  };
}

export function ContactForm({ businessName, whatsappNumber, email, endpoint, topics, classes }: ContactFormProps) {
  const id = useId();
  const [status, setStatus] = useState<string>("");

  const channel = endpoint ? "form" : whatsappNumber ? "whatsapp" : email ? "email" : null;
  const buttonLabel = channel === "whatsapp" ? "Send via WhatsApp" : channel === "email" ? "Send via email" : "Send message";

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    if (channel === "form") return; // Let the browser submit to the endpoint.
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const topic = String(data.get("topic") || "").trim();
    const message = String(data.get("message") || "").trim();

    const lines = [
      `Hello ${businessName}, my name is ${name}.`,
      topic ? `Topic: ${topic}` : "",
      "",
      message,
      phone ? `\nYou can reach me on ${phone}.` : "",
    ].filter((line, index) => line !== "" || index === 2);
    const text = lines.join("\n");

    if (channel === "whatsapp") {
      const url = buildWhatsAppUrl(whatsappNumber, text);
      if (url) {
        window.open(url, "_blank", "noopener,noreferrer");
        setStatus("WhatsApp has opened in a new tab with your message ready to send.");
      }
      return;
    }
    if (channel === "email" && email) {
      const subject = topic ? `${topic} — website enquiry` : "Website enquiry";
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
      setStatus("Your email app has opened with your message ready to send.");
    }
  }

  return (
    <form
      action={endpoint || undefined}
      method={endpoint ? "POST" : undefined}
      onSubmit={handleSubmit}
      className={classes.form ?? "grid gap-5"}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor={`${id}-name`} className={classes.label}>
            Your name
          </label>
          <input id={`${id}-name`} name="name" type="text" autoComplete="name" required className={classes.field} />
        </div>
        <div className="grid gap-2">
          <label htmlFor={`${id}-phone`} className={classes.label}>
            Phone <span className="font-normal">(optional)</span>
          </label>
          <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" className={classes.field} />
        </div>
      </div>

      {topics?.length ? (
        <div className="grid gap-2">
          <label htmlFor={`${id}-topic`} className={classes.label}>
            What is it about?
          </label>
          <select id={`${id}-topic`} name="topic" className={classes.field} defaultValue={topics[0]}>
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>
      ) : null}

      <div className="grid gap-2">
        <label htmlFor={`${id}-message`} className={classes.label}>
          Message
        </label>
        <textarea id={`${id}-message`} name="message" rows={5} required className={`${classes.field} h-auto py-3`} />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" className={classes.button} disabled={!channel}>
          {buttonLabel}
        </button>
        <p role="status" aria-live="polite" className={classes.note ?? "text-sm opacity-75"}>
          {status}
        </p>
      </div>
    </form>
  );
}

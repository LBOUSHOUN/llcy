import { site } from "../lib/site";

export default function WhatsAppButton({ label = "Talk to NextOra", className = "btn btn-gold" }) {
  const href = site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Salam NextOra, I want to know more about your US LLC packages.")}`
    : "/contact";

  return (
    <a className={className} href={href} target={site.whatsapp ? "_blank" : undefined} rel="noreferrer">
      {label}
    </a>
  );
}

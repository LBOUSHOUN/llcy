import Link from "next/link";
import { site } from "../lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand footer-brand"><span className="brand-mark">N</span><span className="brand-word">NEXT<span>ORA</span></span></div>
          <p>{site.tagline}</p>
          <p className="muted">Morocco-based support for entrepreneurs building US business infrastructure.</p>
        </div>
        <div>
          <h4>Company</h4>
          <Link href="/about">About</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h4>LLC</h4>
          <Link href="/llc/montana">Montana</Link>
          <Link href="/llc/new-mexico">New Mexico</Link>
          <Link href="/llc/wyoming">Wyoming</Link>
          <Link href="/llc">Compare states</Link>
        </div>
        <div>
          <h4>Legal</h4>
          <Link href="/legal/privacy">Privacy</Link>
          <Link href="/legal/terms">Terms</Link>
          <Link href="/legal/refund">Refund policy</Link>
          <Link href="/legal/disclaimer">Disclaimer</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} NextOra. All rights reserved.</span>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </div>
    </footer>
  );
}

import Link from "next/link";
import WhatsAppButton from "./WhatsAppButton";

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link className="brand" href="/" aria-label="NextOra home">
          <span className="brand-mark">N</span>
          <span className="brand-word">NEXT<span>ORA</span></span>
        </Link>
        <nav className="nav-links" aria-label="Primary navigation">
          <Link href="/llc">Start an LLC</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/services">Services</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/about">About</Link>
        </nav>
        <WhatsAppButton label="Start now" className="btn btn-gold nav-cta" />
      </div>
    </header>
  );
}

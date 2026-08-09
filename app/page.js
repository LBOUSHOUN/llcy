import Link from "next/link";
import StateCards from "../components/StateCards";
import Pricing from "../components/Pricing";
import FAQList from "../components/FAQList";
import WhatsAppButton from "../components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-glow" />
        <div className="container hero-grid">
          <div>
            <div className="kicker">Morocco → United States</div>
            <h1>Launch your US business. <span>From Morocco.</span></h1>
            <p className="hero-copy">Form your US LLC, get your EIN, and build the infrastructure your business needs — remotely, clearly and with human support.</p>
            <div className="hero-actions">
              <WhatsAppButton label="Start my LLC" />
              <Link className="btn btn-outline" href="/llc">Compare states</Link>
            </div>
            <div className="trust-row"><span>LLC Formation</span><span>EIN</span><span>Registered Agent</span><span>Business Setup</span></div>
          </div>
          <div className="hero-panel">
            <div className="mini-label">US LLC packages</div>
            <div className="hero-price"><span>Starting from</span><strong>999 DH</strong></div>
            <div className="hero-lines">
              <div><span>Montana</span><strong>999 DH</strong></div>
              <div><span>New Mexico</span><strong>1,599 DH</strong></div>
              <div><span>Wyoming</span><strong>1,999 DH</strong></div>
            </div>
            <p>No fake guarantees. Clear scope. Clear next steps.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head"><div className="kicker">Choose your state</div><h2>Three clear starting points.</h2><p>Compare the options, then choose the plan that matches how much support you want.</p></div>
          <StateCards />
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-head"><div className="kicker">Pricing</div><h2>Start simple. Upgrade when you need more.</h2><p>Montana pricing shown below. New Mexico and Wyoming follow the same Basic → Ultimate → Launch structure.</p></div>
          <Pricing stateSlug="montana" compact />
          <div className="center"><Link className="btn btn-outline" href="/pricing">Compare all pricing</Link></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head"><div className="kicker">How it works</div><h2>Choose. Submit. Form. Launch.</h2></div>
          <div className="steps-grid">
            {[['01','Choose','Select a state and package.'],['02','Submit','Provide the information needed for your order.'],['03','We coordinate','We handle the included formation and setup steps.'],['04','Launch','Receive your documents and continue with your business setup.']].map(([n,t,d]) => <div className="step" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section split-section">
        <div className="container split-grid">
          <div>
            <div className="kicker">Why NextOra</div>
            <h2>More than a formation checkout.</h2>
            <p>NextOra is designed for founders who want to go from company formation to an operating online business — with technical help available when they need it.</p>
            <div className="feature-list">
              <div><strong>Transparent pricing</strong><span>Understand what you are paying for before you start.</span></div>
              <div><strong>Built for Moroccan founders</strong><span>Support that understands the local context and international goal.</span></div>
              <div><strong>Human support</strong><span>Direct communication instead of being lost inside a generic filing platform.</span></div>
              <div><strong>Development & automation</strong><span>Move beyond the LLC into websites, CRM and business systems.</span></div>
            </div>
          </div>
          <div className="quote-card">
            <div className="quote-mark">N</div>
            <h3>Your company is only the beginning.</h3>
            <p>Formation → Payments → Website → CRM → Automation → Growth</p>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-head"><div className="kicker">FAQ</div><h2>Clear answers before you start.</h2></div>
          <FAQList />
          <div className="center"><Link className="text-link" href="/faq">See all FAQs →</Link></div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-box"><div><div className="kicker">Ready?</div><h2>Your US business starts here.</h2><p>Choose your state. Choose your plan. We’ll guide you through the rest.</p></div><WhatsAppButton label="Talk to NextOra" /></div>
      </section>
    </>
  );
}

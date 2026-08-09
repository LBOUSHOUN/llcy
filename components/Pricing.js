import Link from "next/link";
import { inclusions, plans, states } from "../lib/site";

export default function Pricing({ stateSlug = "montana", compact = false }) {
  const state = states.find((s) => s.slug === stateSlug) || states[0];
  const statePlans = plans[state.slug];
  return (
    <div>
      {!compact && (
        <div className="state-tabs" aria-label="State pricing navigation">
          {states.map((s) => <Link key={s.slug} className={s.slug === state.slug ? "active" : ""} href={`/pricing?state=${s.slug}`}>{s.name}</Link>)}
        </div>
      )}
      <div className="pricing-grid">
        {statePlans.map((plan) => (
          <article className={`pricing-card ${plan.featured ? "featured" : ""}`} key={plan.name}>
            {plan.featured && <div className="popular-badge">Most Popular</div>}
            <div className="eyebrow">{state.name}</div>
            <h3>{plan.name}</h3>
            <p>{plan.note}</p>
            <div className="big-price"><strong>{plan.price.toLocaleString()}</strong><span> DH</span></div>
            <ul>
              {inclusions[plan.name].map((item) => <li key={item}>✓ {item}</li>)}
            </ul>
            <Link className={plan.featured ? "btn btn-gold full" : "btn btn-outline full"} href={`/contact?state=${state.slug}&plan=${plan.name.toLowerCase()}`}>Choose {plan.name}</Link>
          </article>
        ))}
      </div>
    </div>
  );
}

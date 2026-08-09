import Link from "next/link";
import { states } from "../lib/site";

export default function StateCards() {
  return (
    <div className="state-grid">
      {states.map((state) => (
        <article className="card state-card" key={state.slug}>
          <div className="eyebrow">{state.accent}</div>
          <h3>{state.name}</h3>
          <p className="state-short">{state.short}</p>
          <div className="price-line"><span>From</span><strong>{state.price.toLocaleString()} DH</strong></div>
          <p>{state.description}</p>
          <Link className="text-link" href={`/llc/${state.slug}`}>View {state.name} →</Link>
        </article>
      ))}
    </div>
  );
}

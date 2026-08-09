import { notFound } from "next/navigation";
import Pricing from "../../../components/Pricing";
import { states } from "../../../lib/site";
import WhatsAppButton from "../../../components/WhatsAppButton";

export function generateStaticParams(){return states.map((s)=>({state:s.slug}));}
export async function generateMetadata({params}){const {state}=await params; const s=states.find(x=>x.slug===state); return {title:s?`${s.name} LLC`:"LLC"};}
export default async function StatePage({params}){const {state}=await params; const s=states.find(x=>x.slug===state); if(!s) notFound(); return <><section className="page-hero"><div className="container narrow"><div className="kicker">{s.accent}</div><h1>{s.name} LLC from {s.price.toLocaleString()} DH.</h1><p>{s.description}</p><div className="hero-actions"><WhatsAppButton label={`Start ${s.name} LLC`} /><a className="btn btn-outline" href="#plans">View plans</a></div></div></section><section className="section" id="plans"><div className="container"><div className="section-head"><h2>{s.name} packages</h2><p>Choose Basic, Ultimate or Launch depending on how much setup support you want.</p></div><Pricing stateSlug={s.slug} compact /></div></section></>}

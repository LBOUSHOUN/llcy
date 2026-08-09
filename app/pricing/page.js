import Pricing from "../../components/Pricing";
import { states } from "../../lib/site";

export const metadata = { title: "Pricing" };
export default async function PricingPage({searchParams}){const sp=await searchParams; const slug=states.some(s=>s.slug===sp?.state)?sp.state:"montana"; return <><section className="page-hero"><div className="container narrow"><div className="kicker">Transparent pricing</div><h1>Choose a state. Choose a level.</h1><p>Basic covers formation essentials. Ultimate adds setup and follow-up. Launch adds a standardized digital business launch kit.</p></div></section><section className="section"><div className="container"><Pricing stateSlug={slug} /></div></section></>}

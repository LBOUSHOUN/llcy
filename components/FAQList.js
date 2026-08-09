const faqs = [
  ["Can I form a US LLC while living in Morocco?", "Non-US residents can generally own US LLCs. The exact filing, tax and reporting obligations depend on the state and your situation."],
  ["Do I need to travel to the United States?", "The formation process can generally be handled remotely. Some third-party banking or payment services may have their own identity and eligibility requirements."],
  ["Do I need an SSN to request an EIN?", "An SSN is not always required for an international EIN application. The application route depends on the responsible party and circumstances."],
  ["Which state should I choose?", "It depends on your business, costs, ongoing requirements and other factors. NextOra provides general setup guidance, not legal or tax advice."],
  ["Is a Stripe, PayPal, Wise or bank account guaranteed?", "No. Approval is always controlled by the third-party provider. We can help you prepare and navigate the setup, but we never guarantee approval."],
  ["Does forming an LLC mean I have no US tax filings?", "No. Formation and tax/reporting obligations are separate. Some foreign-owned US entities can have US reporting requirements even when no US income tax is due."],
  ["What happens after formation?", "You receive your company documents and continue with the services in your plan, such as EIN assistance, setup guidance, website launch or technical infrastructure."],
];

export default function FAQList() {
  return <div className="faq-list">{faqs.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>;
}

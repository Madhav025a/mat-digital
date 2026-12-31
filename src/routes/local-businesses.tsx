import { createFileRoute } from '@tanstack/react-router';
import { Check } from 'lucide-react';
import { CTA, Eyebrow, Offer, Process, FinalCTA } from '@/components/site';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/local-businesses')({
  head: () => seo('Websites for Local Businesses & Contractors', 'Clear, professional websites for local businesses, contractors and service providers. Help customers find your services, request a quote and book a call.'),
  component: LocalBusinesses,
});

function LocalBusinesses() {
  const benefits = ['Explain your services and the areas you cover.', 'Make it easy to request a quote or get in touch.', 'Show your work and the client stories you can stand behind.', 'Give customers a clear experience on phones, tablets and desktop.'];
  const businesses = ['Contractors & tradespeople', 'Home improvement & property services', 'Cleaning & laundry businesses', 'Landscaping & outdoor services', 'Repair & maintenance businesses', 'Other local shops & service businesses'];
  return <main><section className="page-hero"><div className="wrap"><Eyebrow>FOR LOCAL BUSINESSES & CONTRACTORS</Eyebrow><h1>Local expertise.<br/><em>A stronger online presence.</em></h1><p>Whether you run a contracting company, a local shop or a service business, help customers understand what you do, where you work and how to take the next step.</p><CTA>Apply for a Free Homepage Design</CTA></div></section><section className="section"><div className="wrap feature-editorial"><div><Eyebrow>BUILT AROUND YOUR BUSINESS</Eyebrow><h2>Your services.<br/>Easy to find. Easy to choose.</h2><p>A practical website that tells your story, answers common questions and gives local customers a simple way to contact you.</p><ul className="check-list">{benefits.map(benefit => <li key={benefit}><Check size={17}/>{benefit}</li>)}</ul></div><div><Eyebrow>WHO WE HELP</Eyebrow><div className="ai-feature-list">{businesses.map((business, index) => <div key={business}><span>0{index + 1}</span><h3>{business}</h3></div>)}</div></div></div></section><Offer/><Process/><FinalCTA/></main>;
}

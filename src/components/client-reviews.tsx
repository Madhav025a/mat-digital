import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Globe, Layers, Star } from 'lucide-react';

const clients = [
  { name: 'Vincent Guthrie', company: 'Integrated Waste Services', initials: 'VG', scope: 'Two websites. Two applications.', detail: 'MAT Digital built two websites and two applications for Vincent’s business.', featured: true },
  { name: 'Kellye Bradley', company: 'Levy Contractors', initials: 'KB', scope: 'Website design & development', detail: 'MAT Digital built a website for Kellye’s contracting business.', featured: false },
  { name: 'Bob Beddingfield', company: 'Water Energy', initials: 'BB', scope: 'Website design & development', detail: 'MAT Digital built a website for Bob’s business, Water Energy.', featured: false },
  { name: 'Dave Heberly', company: 'Ohzone Laundry', initials: 'DH', scope: 'Website design & development', detail: 'MAT Digital built a website for Dave’s laundry business.', featured: false },
  { name: 'Tom Brauch', company: 'ADVM2 Enviromental', initials: 'TB', scope: 'Website design & development', detail: 'MAT Digital built a website for Tom’s business, ADVM2 Enviromental.', featured: false },
];

export function ClientReviews() {
  return <section className="client-reviews" aria-labelledby="client-reviews-title">
    <div className="client-reviews-heading">
      <div><span className="eyebrow"><span className="green-dot"/>RECENT CLIENT PROJECTS</span><h2 id="client-reviews-title">Real people.<br/><em>Work we’re proud of.</em></h2></div>
      <p>From a new website to connected applications, here are five recent businesses we’ve worked with.</p>
    </div>
    <div className="client-project-grid">
      {clients.map(client => <article className={`client-project-card ${client.featured ? 'featured' : ''}`} key={client.name}>
        <div className="client-project-top"><span className="client-initials" aria-hidden="true">{client.initials}</span><span className="client-project-label">{client.featured ? 'WEBSITES + APPLICATIONS' : 'WEBSITE PROJECT'}</span></div>
        <h3>{client.company}</h3><p>{client.detail}</p>
        <div className="client-project-scope">{client.featured ? <Layers size={17}/> : <Globe size={17}/>}<span>{client.scope}</span></div>
        <div className="client-project-owner"><b>{client.name}</b><span>Business owner</span></div>
      </article>)}
    </div>
    <p className="client-source-note">Project details supplied by MAT Digital. These are project highlights, not customer quotations or ratings.</p>
    <div className="google-reviews-panel" role="region" aria-label="Google reviews">
      <div className="google-review-badge"><span>Google reviews</span><span className="review-gold-stars" aria-hidden="true">{Array.from({length: 5}, (_, index) => <Star key={index} size={21} fill="currentColor"/>)}</span><small>Decorative stars · not a rating</small></div>
      <div className="google-reviews-copy"><h3>Let our clients do the talking.</h3><p>Google reviews haven’t been linked yet. Watch the supplied client testimonials below in the meantime.</p><span className="reviews-pending">Awaiting a verified Google reviews link</span></div>
      <Link to="/" hash="book-a-call" className="text-link">Talk about your project <ArrowUpRight size={17}/></Link>
    </div>
  </section>;
}
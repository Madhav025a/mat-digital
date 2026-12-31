import { ArrowUpRight, Globe, Layers } from 'lucide-react';

const clients = [
  { name: 'Vincent Guthrie', company: 'Integrated Waste Services', initials: 'VG', label: 'WEBSITES + APPLICATIONS', scope: 'Two websites. Two applications.', detail: 'MAT Digital built two websites and two applications for Vincent’s business.', featured: true, projects: [{label: 'IWS website', url: 'https://iwservices.net/'}, {label: 'Integrated Valet website', url: 'https://integratedvalet.com/'}, {label: 'WasteOps application', url: 'https://wasteops.iwservices.net/'}, {label: 'ValetPay application', url: 'https://valetpay.iwservices.net/'}] },
  { name: 'Kellye Bradley', company: 'Levy Contractors', initials: 'KB', label: 'WEBSITE PROJECT', scope: 'Website design & development', detail: 'MAT Digital built a website for Kellye’s contracting business.', featured: false, projects: [{label: 'View website', url: 'https://levycontractors.com/'}] },
  { name: 'Bob Beddingfield', company: 'Water Energy', initials: 'BB', label: 'TWO LANDING PAGES', scope: 'Two landing pages: residential & commercial', detail: 'MAT Digital created two landing pages for Water Energy’s residential and commercial services.', featured: false, projects: [{label: 'Residential landing page', url: 'https://residential.mywaterenergy.com/'}, {label: 'Commercial landing page', url: 'https://commercial.mywaterenergy.com/'}] },
  { name: 'Dave Heberly', company: 'Ohzone Laundry', initials: 'DH', label: 'WEBSITE PROJECT', scope: 'Website design & development', detail: 'MAT Digital built a website for Dave’s laundry business.', featured: false, projects: [{label: 'View website', url: 'https://www.ohzonelaundry.com/'}] },
  { name: 'Tom Brauch', company: 'ADVM2 Enviromental', initials: 'TB', label: 'WEBSITE PROJECT', scope: 'Website design & development', detail: 'MAT Digital built a website for Tom’s business, ADVM2 Enviromental.', featured: false, projects: [{label: 'View website', url: 'https://advm2.com/'}] },
];

export function ClientReviews() {
  return <section className="client-reviews" aria-labelledby="client-reviews-title">
    <div className="client-reviews-heading">
      <div><span className="eyebrow"><span className="green-dot"/>RECENT CLIENT PROJECTS</span><h2 id="client-reviews-title">Real people.<br/><em>Work we’re proud of.</em></h2></div>
      <p>From websites and landing pages to connected applications, explore projects for five recent businesses we’ve worked with.</p>
    </div>
    <div className="client-project-grid">
      {clients.map(client => <article className={`client-project-card ${client.featured ? 'featured' : ''}`} key={client.name}>
        <div className="client-project-top"><span className="client-initials" aria-hidden="true">{client.initials}</span><span className="client-project-label">{client.label}</span></div>
        <h3>{client.company}</h3><p>{client.detail}</p>
        <div className="client-project-scope">{client.featured ? <Layers size={17}/> : <Globe size={17}/>}<span>{client.scope}</span></div>
        <div className="client-project-links" aria-label={`${client.company} project links`}>{client.projects.map(project => <a key={project.url} href={project.url} target="_blank" rel="noopener noreferrer">{project.label}<ArrowUpRight size={16} aria-hidden="true"/></a>)}</div>
        <div className="client-project-owner"><b>{client.name}</b><span>Business owner</span></div>
      </article>)}
    </div>
    <p className="client-source-note">Project details supplied by MAT Digital. These are project highlights, not customer quotations or ratings.</p>
  </section>;
}
import { createFileRoute, Link } from '@tanstack/react-router';
import { Eyebrow } from '@/components/site';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/terms-and-conditions')({
  head: () => seo('Terms and Conditions', 'Terms for using the MAT Digital website, requesting a homepage design and discussing website or application projects.'),
  component: Terms,
});

function Terms() {
  return <main><section className="page-hero"><div className="wrap"><Eyebrow>MAT DIGITAL</Eyebrow><h1>Terms and Conditions</h1><p>Clear expectations for using our website and taking the next step with MAT Digital.</p></div></section><article className="wrap legal-content">
    <p>Last updated: 31 December 2026. These terms apply to your use of the MAT Digital website. A separate written agreement will define the scope and commercial terms of any paid project.</p>
    <section><h2>1. Using this website</h2><p>Use this website lawfully and provide accurate information when contacting us or applying. Do not attempt to disrupt the site, access private information, submit malicious content or misrepresent another person or business.</p></section>
    <section><h2>2. Complimentary homepage design</h2><p>The free homepage-design offer is a custom design concept, not a complete website build. Applications are assessed for suitability, including business needs, budget and readiness. Applying or receiving a potential-fit result does not guarantee acceptance. MAT Digital reviews applications before design work begins.</p><p>Receiving a homepage concept does not require you to purchase a website. Any development, hosting, integrations, ongoing support or other paid work must be agreed separately. Do not publish or commercially reuse a supplied concept unless permission or a project agreement allows it.</p></section>
    <section><h2>3. Project scope and payment</h2><p>A paid engagement begins only when both parties agree to its terms. Scope, deliverables, fees, payment schedule, timelines, revisions, cancellation arrangements and ownership or licensing are set out in the applicable project agreement. A form submission or calendar booking does not create a paid engagement.</p></section>
    <section><h2>4. Results and client stories</h2><p>Our website describes services designed to support enquiries and business growth. We do not guarantee a particular number of leads, jobs, conversions or revenue. Performance depends on factors including traffic, market conditions, your offer and how enquiries are handled. Client stories reflect individual experiences and do not promise the same outcome for every business.</p></section>
    <section><h2>5. Website content and intellectual property</h2><p>MAT Digital’s branding, website copy and design are protected by applicable intellectual-property laws. Third-party materials belong to their respective owners. Viewing this site does not grant permission to reproduce its content commercially. Rights to deliverables for an individual project are governed by its written agreement.</p></section>
    <section><h2>6. Third-party services</h2><p>Google Calendar, LinkedIn, WhatsApp and other linked or embedded services are operated by third parties under their own terms. We do not control their availability or content. Please review their terms before using them.</p></section>
    <section><h2>7. Privacy</h2><p>Our <Link to="/privacy-policy">Privacy Policy</Link> explains how we handle forms, bookings, visitor analytics and embedded services.</p></section>
    <section><h2>8. Availability and responsibility</h2><p>We aim to keep information accurate and the website available, but content may change and access may be interrupted. Nothing in these terms excludes rights or liability that cannot lawfully be excluded. The responsibilities for a paid project are defined in its separate agreement.</p></section>
    <section><h2>9. Questions and changes</h2><p>Contact <a href="mailto:madhav@matdigital.in">madhav@matdigital.in</a> or <a href="mailto:tech@matdigital.in">tech@matdigital.in</a> about these terms. We may update them when the website or services change; the latest version and revision date will appear here.</p></section>
    <Link to="/contact" className="text-link">Get in Touch</Link>
  </article></main>;
}

import {createFileRoute} from '@tanstack/react-router';
import {seo} from '@/lib/seo';
import {BookCallCTA,Eyebrow} from '@/components/site';
import {ApplicationForm} from '@/components/application-form';
export const Route=createFileRoute('/free-homepage-design')({head:()=>seo('Apply for your free homepage design','Tell us about your business and goals. Qualified businesses can explore a complimentary MAT Digital homepage design concept.'),component:Apply});
function Apply(){return <main><section className="application-intro wrap"><Eyebrow>A FRESH START FOR YOUR WEBSITE</Eyebrow><h1>Let’s see if your business qualifies for a <em>free homepage design.</em></h1><p>We create custom homepage concepts for businesses serious about improving their online presence. Answer a few questions so we can understand your business, goals and the right next step.</p><div className="application-intro-actions"><BookCallCTA/></div></section><div className="application-layout"><ApplicationForm/><p className="notice-strip">Complimentary design concept, not a completed website. Applications are reviewed before design work begins. No purchase obligation.</p></div></main>}

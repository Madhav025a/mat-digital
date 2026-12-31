import {createFileRoute} from '@tanstack/react-router';
import {seo} from '@/lib/seo';
import {Eyebrow,ResultsContent,FinalCTA} from '@/components/site';
export const Route=createFileRoute('/results')({head:()=>seo('MAT Digital client stories','Watch client testimonials shared on LinkedIn and a supplied video. Verified performance results are published only when available.'),component:Results});
function Results(){return <main><section className="page-hero"><div className="wrap"><Eyebrow>OUR WORK. YOUR NEXT OPPORTUNITY.</Eyebrow><h1>Don’t just take<br/><em>our word for it.</em></h1><p>Watch the client videos shared below. We publish only real customer experiences and verified performance results.</p></div></section><section className="section"><ResultsContent/></section><FinalCTA/></main>}

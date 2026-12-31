import {createFileRoute} from '@tanstack/react-router';
import {seo} from '@/lib/seo';
import {Eyebrow,ResultsContent,FinalCTA} from '@/components/site';
export const Route=createFileRoute('/results')({head:()=>seo('Client stories and results','Explore MAT Digital client stories and verified evidence. Approved testimonials and results are being prepared.'),component:Results});
function Results(){return <main><section className="page-hero"><div className="wrap"><Eyebrow>OUR WORK. YOUR NEXT OPPORTUNITY.</Eyebrow><h1>Don’t just take<br/><em>our word for it.</em></h1><p>Genuine client videos and approved results will be added here. Until then, we won’t fill the gaps with made-up testimonials or performance claims.</p></div></section><section className="section"><ResultsContent/></section><FinalCTA/></main>}

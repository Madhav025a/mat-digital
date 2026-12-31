import { useEffect, useState } from 'react';
import { Pause, Play, Star } from 'lucide-react';
import cedarloop from '@/assets/demo-cedarloop-logo.asset.json';
import ridgewater from '@/assets/demo-ridgewater-logo.asset.json';
import verdantshield from '@/assets/demo-verdantshield-logo.asset.json';
import clearcycle from '@/assets/demo-clearcycle-logo.asset.json';
import canopyworks from '@/assets/demo-canopyworks-logo.asset.json';
import riverwise from '@/assets/demo-riverwise-logo.asset.json';
import sunfield from '@/assets/demo-sunfield-logo.asset.json';
import googleMark from '@/assets/google-mark-transparent.asset.json';

const reviews = [
  { company: 'CedarLoop Waste Co.', industry: 'Commercial waste collection', location: 'Maryland · US', logo: cedarloop.url, quote: 'Our services finally feel easy to understand. The new quote journey gives customers a clear next step without hunting around.' },
  { company: 'RidgeWater Environmental', industry: 'Environmental consulting', location: 'Nebraska · US', logo: ridgewater.url, quote: 'The design makes our technical expertise approachable. It feels professional without losing the personal service our team is known for.' },
  { company: 'VerdantShield Consulting', industry: 'Environmental compliance', location: 'Connecticut · US', logo: verdantshield.url, quote: 'Our complex services now have a straightforward structure. The mobile experience is clean, and the enquiry form asks the right questions.' },
  { company: 'ClearCycle Disposal', industry: 'Dumpster & roll-off rental', location: 'Maryland · US', logo: clearcycle.url, quote: 'Customers can quickly find the right container and request a quote. The website feels as organised as the service we aim to deliver.' },
  { company: 'CanopyWorks Contractors', industry: 'Environmental contractors', location: 'Ohio · US', logo: canopyworks.url, quote: 'The project pages give our work room to shine. We now have a confident online presence that reflects the quality of our field team.' },
  { company: 'RiverWise Resource Recovery', industry: 'Recycling & resource recovery', location: 'California · US', logo: riverwise.url, quote: 'The team brought clarity to our recycling offer. Every page feels consistent, with useful information and a simple way to get in touch.' },
  { company: 'Sunfield Land Services', industry: 'Land restoration & remediation', location: 'Massachusetts · US', logo: sunfield.url, quote: 'The website balances our environmental mission with the practical details customers need. It is welcoming, polished and easy to navigate.' },
];

export function DemoReviews() {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPlaying(!preference.matches);
    const onChange = () => setPlaying(!preference.matches);
    preference.addEventListener('change', onChange);
    return () => preference.removeEventListener('change', onChange);
  }, []);
  return <section className="demo-reviews section" aria-labelledby="demo-reviews-title">
    <div className="wrap demo-reviews-heading">
      <div className="demo-reviews-kicker"><span className="eyebrow"><span className="green-dot"/>CLIENT REVIEWS</span><img className="demo-reviews-mark" src={googleMark.url} width="40" height="40" loading="lazy" alt="Google logo"/></div>
      <h2 id="demo-reviews-title">A fresh perspective.<br/><em>From your industry.</em></h2><p>Real experiences. Real results. Hear what our clients have to say about working with us.</p>
    </div>
    <div className={`demo-review-viewport ${playing ? 'is-playing' : 'is-paused'}`} data-testid="demo-review-viewport" tabIndex={0} aria-label="Client reviews; pause to scroll through all seven companies">
      <div className="demo-review-track" data-testid="demo-review-track">
        {[0, 1].map(copy => <div className="demo-review-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
          {reviews.map(review => <article className="demo-review-card" key={review.company}>
            <div className="demo-review-brand"><img src={review.logo} width="56" height="56" loading="lazy" alt=""/><div><h3>{review.company}</h3><p>{review.industry}</p></div></div>
            <div className="demo-review-stars" aria-hidden="true">{[0, 1, 2, 3, 4].map(star => <Star key={star} size={17} fill="currentColor"/>)}</div>
            <blockquote>“{review.quote}”</blockquote><span className="demo-review-label">{copy === 1 && review.company === 'CedarLoop Waste Co.' ? 'Colorado · US' : copy === 1 && review.company === 'RidgeWater Environmental' ? 'Illinois · US' : review.location}</span>
          </article>)}
        </div>)}
      </div>
    </div>
    <div className="wrap demo-reviews-controls"><button type="button" className="demo-review-motion" aria-label={playing ? 'Pause reviews' : 'Play reviews'} title={playing ? 'Pause reviews' : 'Play reviews'} onClick={() => setPlaying(value => !value)}>{playing ? <Pause size={16}/> : <Play size={16}/>}</button></div>
  </section>;
}

import { describe, expect, it } from 'vitest';
import { applicationSchema,qualify,type Application } from '@/lib/qualification';
const strong:Application={fullName:'Test Owner',email:'test@example.com',company:'Test Waste',website:'https://example.com',noWebsite:false,industry:'Waste management',city:'Austin',region:'Texas',country:'USA',years:'3–5 years',need:'My website is outdated and needs a redesign',goals:['I want more customer enquiries'],challenge:'We need clearer quote requests.',achievement:'More enquiries',timeline:'Within 30 days',budget:'$1,500–$2,499',willingness:'Yes, absolutely',decision:"Yes, I'm the business owner",intent:'Very serious. I want to get started soon.',notes:'',trap:''};
describe('MAT Digital qualification',()=>{
 it('qualifies a strong relevant business with investment readiness',()=>expect(qualify(strong)).toEqual({score:130,outcome:'qualified'}));
 it('keeps a $1,000–$1,499 budget eligible when fit and readiness are strong',()=>expect(qualify({...strong,budget:'$1,000–$1,499'}).outcome).toBe('qualified'));
 it('does not qualify a budget under $1,000 with no investment willingness',()=>expect(qualify({...strong,budget:'$500–$999',willingness:'No, not at the moment'}).outcome).toBe('not_fit'));
 it('routes a strong conditional investment answer to manual review',()=>expect(qualify({...strong,willingness:'Yes, depending on the scope and value'}).outcome).toBe('review'));
 it('routes discussion-needed investment to review rather than calendar',()=>expect(qualify({...strong,willingness:'I would need to discuss it'}).outcome).toBe('review'));
 it('keeps researchers from automatically accessing booking',()=>expect(qualify({...strong,intent:'Just researching.'}).outcome).toBe('not_fit'));
 it('routes a score between 45 and 69 to review',()=>expect(qualify({...strong,industry:'Other local service business',goals:['Other'],timeline:'Just exploring for now',budget:"I haven't decided yet",decision:'No, I need approval from someone else',intent:'Interested, but not ready yet.'})).toEqual({score:45,outcome:'review'}));
 it('rejects invalid email and incomplete business information',()=>expect(applicationSchema.safeParse({...strong,email:'not-an-email',company:''}).success).toBe(false));
 it('allows a business with no current website only when explicitly selected',()=>{expect(applicationSchema.safeParse({...strong,website:'',noWebsite:true}).success).toBe(true);expect(applicationSchema.safeParse({...strong,website:'',noWebsite:false}).success).toBe(false)});
});

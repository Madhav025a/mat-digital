import { z } from 'zod';
export const industries = ['Waste management','Dumpster / roll-off rental','Junk removal','Skip hire','Commercial waste services','Environmental consulting','Environmental services','Recycling','Other local service business'] as const;
export const needs = ["I don't have a website",'My website is outdated and needs a redesign',"My website looks okay but doesn't generate enough enquiries",'My website is not mobile-friendly','My website is difficult to manage','I have a website but want a more modern experience','I am launching a new business'] as const;
export const goals = ['I want more customer enquiries','I want more quote requests','I want to generate 10–15 additional jobs per month','I want a more professional online presence','I want to compete with larger businesses','I want to improve customer trust','I want to automate customer interactions','I want to improve website performance','Other'] as const;
export const timelines = ['Immediately','Within 2 weeks','Within 30 days','Within 60 days','Within 3 months','Just exploring for now'] as const;
export const budgets = ['Under $500','$500–$999','$1,000–$1,499','$1,500–$2,499','$2,500–$5,000','$5,000+',"I haven't decided yet"] as const;
export const willingness = ['Yes, absolutely','Yes, depending on the scope and value','I would need to discuss it','No, not at the moment'] as const;
export const decisions = ["Yes, I'm the business owner",'Yes, I make the final decision','I share the decision with someone else','No, I need approval from someone else'] as const;
export const intents = ['Very serious. I want to get started soon.','Serious, but I need to understand the options.','Interested, but not ready yet.','Just researching.'] as const;
const text = z.string().trim().min(1).max(300);
export const applicationSchema = z.object({fullName:text,email:z.string().trim().email().max(255),company:text,website:z.string().max(500),noWebsite:z.boolean(),industry:z.enum(industries),city:text,region:text,country:text,years:z.enum(['Less than 1 year','1–3 years','3–5 years','5–10 years','10+ years']),need:z.enum(needs),goals:z.array(z.enum(goals)).min(1),challenge:z.string().trim().min(1).max(3000),achievement:text,timeline:z.enum(timelines),budget:z.enum(budgets),willingness:z.enum(willingness),decision:z.enum(decisions),intent:z.enum(intents),notes:z.string().max(3000),trap:z.string().max(300)}).refine(d=>d.noWebsite || /^https?:\/\/[^\s]+\.[^\s]+$/i.test(d.website),{message:'Enter a full website URL, including https://, or select no website.',path:['website']});
export type Application = z.infer<typeof applicationSchema>;
export type Outcome = 'qualified' | 'review' | 'not_fit';
export function qualify(a: Application): {score:number;outcome:Outcome} {
 let score = a.industry === 'Other local service business' ? 10 : 20;
 score += 15;
 if(a.goals.some(g=>g.includes('enquiries')||g.includes('quote requests')||g.includes('jobs'))) score+=15;
 if(timelines.slice(0,3).includes(a.timeline)) score+=15; else if(a.timeline==='Within 60 days') score+=10;
 const budgetIndex=budgets.indexOf(a.budget);
 if(budgetIndex===2) score+=10; else if(budgetIndex>=3&&budgetIndex<=5) score+=20;
 if(a.willingness==='Yes, absolutely') score+=20;
 if(decisions.slice(0,2).includes(a.decision)) score+=15; else if(a.decision===decisions[2]) score+=8;
 if(intents.slice(0,2).includes(a.intent)) score+=10;
 if(a.willingness==='No, not at the moment'||a.intent==='Just researching.') return {score,outcome:'not_fit'};
 if(a.willingness==='Yes, depending on the scope and value'||a.willingness==='I would need to discuss it') return {score,outcome:score>=45?'review':'not_fit'};
 const budgetFit=(budgetIndex>=2&&budgetIndex<=5)||a.willingness==='Yes, absolutely';
 return {score,outcome:score>=70&&budgetFit?'qualified':score>=45?'review':'not_fit'};
}
export const contactSchema=z.object({name:text,email:z.string().trim().email().max(255),company:z.string().max(300),message:z.string().trim().min(1).max(3000),trap:z.string().max(300)});

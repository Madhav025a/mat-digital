import { createServerFn } from '@tanstack/react-start';
import { applicationSchema, contactSchema, qualify } from './qualification';
import type { StoredLead } from './lead-store.server';

// On GoDaddy the submission goes into the hosted MySQL database; on Lovable hosting into Lovable Cloud.
// Where neither is available, the submission still counts as received when the business was notified by email.
async function save(lead:StoredLead,insert:(admin:typeof import('@/integrations/supabase/client.server')['supabaseAdmin'])=>PromiseLike<{error:unknown}>):Promise<boolean>{
 const {hostedDatabaseAvailable,saveLeadToHostedDatabase}=await import('./lead-store.server');
 if(hostedDatabaseAvailable())return saveLeadToHostedDatabase(lead);
 if(!process.env['SUPABASE_URL']||!process.env['SUPABASE_SERVICE_ROLE_KEY'])return false;
 try{const {supabaseAdmin}=await import('@/integrations/supabase/client.server');const {error}=await insert(supabaseAdmin);if(error)console.error('lead save failed',error);return !error}
 catch(error){console.error('lead save unavailable',error instanceof Error?error.message:String(error));return false}
}
export const submitApplication=createServerFn({method:'POST'}).inputValidator((d:unknown)=>applicationSchema.parse(d)).handler(async({data})=>{
 const result=qualify(data);
 const id=crypto.randomUUID();
 const saved=await save({kind:'application',id,fullName:data.fullName,email:data.email,company:data.company,application:data,score:result.score,outcome:result.outcome},admin=>admin.from('homepage_applications').insert({id,full_name:data.fullName,email:data.email,company:data.company,application:data,qualification_score:result.score,qualification_outcome:result.outcome}));
 if(data.trap)return {ok:true as const,outcome:result.outcome};
 const {notifyLead}=await import('./lead-email.server');const notified=await notifyLead({id,kind:'application',subject:'New MAT Digital homepage application',text:`${data.fullName}\n${data.email}\n${data.company}\nOutcome: ${result.outcome}\nScore: ${result.score}\n\n${JSON.stringify(data,null,2)}`,submitterEmail:data.email});
 if(!saved&&!notified)return {ok:false as const,outcome:result.outcome};
 return {ok:true as const,outcome:result.outcome};
});
export const submitContact=createServerFn({method:'POST'}).inputValidator((d:unknown)=>contactSchema.parse(d)).handler(async({data})=>{
 const id=crypto.randomUUID();
 const saved=await save({kind:'contact',id,name:data.name,email:data.email,company:data.company,message:data.message},admin=>admin.from('contact_submissions').insert({id,name:data.name,email:data.email,company:data.company,message:data.message}));
 if(data.trap)return {ok:true};
 const {notifyLead}=await import('./lead-email.server');const notified=await notifyLead({id,kind:'contact',subject:'New MAT Digital contact enquiry',text:`${data.name}\n${data.email}\n${data.company}\n\n${data.message}`,submitterEmail:data.email});
 return {ok:saved||notified};
});

import { createServerFn } from '@tanstack/react-start';
import { applicationSchema, contactSchema, qualify } from './qualification';
export const submitApplication=createServerFn({method:'POST'}).inputValidator((d:unknown)=>applicationSchema.parse(d)).handler(async({data})=>{
 const result=qualify(data);
 const id=crypto.randomUUID();
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {error}=await supabaseAdmin.from('homepage_applications').insert({id,full_name:data.fullName,email:data.email,company:data.company,application:data,qualification_score:result.score,qualification_outcome:result.outcome});
 if(error) return {ok:false as const,outcome:result.outcome};
 if(!data.trap){const {notifyOwner}=await import('@lovable.dev/email-js'); const notification=await notifyOwner({subject:'New MAT Digital homepage application',text:`${data.fullName}\n${data.email}\n${data.company}\nOutcome: ${result.outcome}\nScore: ${result.score}\n\n${JSON.stringify(data,null,2)}`,replyTo:data.email},{apiKey:process.env['LOVABLE_API_KEY'],idempotencyKey:`application-${id}`}); console.log('owner notification',JSON.stringify(notification));}
 return {ok:true as const,outcome:result.outcome};
});
export const submitContact=createServerFn({method:'POST'}).inputValidator((d:unknown)=>contactSchema.parse(d)).handler(async({data})=>{
 const id=crypto.randomUUID(); const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {error}=await supabaseAdmin.from('contact_submissions').insert({id,name:data.name,email:data.email,company:data.company,message:data.message});
 if(error)return {ok:false};
 if(!data.trap){const {notifyOwner}=await import('@lovable.dev/email-js');const notification=await notifyOwner({subject:'New MAT Digital contact enquiry',text:`${data.name}\n${data.email}\n${data.company}\n\n${data.message}`,replyTo:data.email},{apiKey:process.env['LOVABLE_API_KEY'],idempotencyKey:`contact-${id}`});console.log('owner notification',JSON.stringify(notification));}
 return {ok:true};
});

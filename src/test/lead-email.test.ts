import { afterEach, describe, expect, it, vi } from 'vitest';
import { notifyLead, thankYouText } from '@/lib/lead-email.server';
const lead={id:'1',kind:'contact' as const,subject:'New MAT Digital contact enquiry',text:'Hello',submitterEmail:'visitor@example.com'};
afterEach(()=>{vi.unstubAllGlobals();vi.unstubAllEnvs()});
describe('enquiry emails on GoDaddy hosting',()=>{
 it('notifies both business inboxes and thanks the visitor',async()=>{
  vi.stubEnv('LOVABLE_API_KEY','');vi.stubEnv('CONTACT_FORM_RECIPIENT_EMAIL','');
  const fetchMock=vi.fn(async(_url:string,_init:{body:string})=>new Response(JSON.stringify({success:true,messageId:'m'})));
  vi.stubGlobal('fetch',fetchMock);
  expect(await notifyLead(lead)).toBe(true);
  const sent=fetchMock.mock.calls.map(call=>JSON.parse(call[1].body) as {to:string[];text:string;from?:string});
  expect(sent[0]?.to).toEqual(['madhav@matdigital.in','tech@matdigital.in']);
  expect(sent[1]?.to).toEqual(['visitor@example.com']);
  expect(sent.every(email=>email.from==='inquiries@matdigital.in')).toBe(true);
 });
 it('reports failure when the gateway rejects the notification',async()=>{
  vi.stubEnv('LOVABLE_API_KEY','');
  vi.stubGlobal('fetch',vi.fn(async()=>new Response(JSON.stringify({success:false,error:'nope'}),{status:400})));
  expect(await notifyLead(lead)).toBe(false);
 });
 it('puts both emails and the WhatsApp number in the thank-you',()=>{
  const text=thankYouText('contact');
  expect(text).toContain('madhav@matdigital.in');expect(text).toContain('tech@matdigital.in');expect(text).toContain('+91 88262 31174');
 });
});

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
const execute=vi.fn(async(_sql:string,_values?:unknown[])=>[[],[]]);
const end=vi.fn(async()=>undefined);
const createConnection=vi.fn(async(_options:{ssl:{rejectUnauthorized:boolean}})=>({execute,end}));
vi.mock('mysql2/promise',()=>({createConnection}));
import { hostedDatabaseAvailable, saveLeadToHostedDatabase } from '@/lib/lead-store.server';
const contact={kind:'contact' as const,id:'id-1',name:'Ann',email:'ann@example.com',company:'Acme',message:"Hi'); DROP TABLE x;--"};
function attachDatabase(){vi.stubEnv('DB_HOST','db');vi.stubEnv('DB_PORT','3306');vi.stubEnv('DB_NAME','site');vi.stubEnv('DB_USER','u');vi.stubEnv('DB_PASSWORD','p')}
beforeEach(()=>{execute.mockClear();end.mockClear();createConnection.mockClear()});
afterEach(()=>{vi.unstubAllEnvs()});
describe('saving enquiries in the GoDaddy database',()=>{
 it('does nothing when no database is attached',async()=>{
  vi.stubEnv('DB_HOST','');
  expect(hostedDatabaseAvailable()).toBe(false);
  expect(await saveLeadToHostedDatabase(contact)).toBe(false);
  expect(createConnection).not.toHaveBeenCalled();
 });
 it('creates the list if needed, stores the enquiry and closes the connection',async()=>{
  attachDatabase();
  expect(await saveLeadToHostedDatabase(contact)).toBe(true);
  expect(createConnection.mock.calls[0]?.[0].ssl).toEqual({rejectUnauthorized:true});
  expect(execute.mock.calls[0]?.[0]).toContain('CREATE TABLE IF NOT EXISTS contact_submissions');
  const insert=execute.mock.calls[1];
  expect(insert?.[0]).toContain('INSERT INTO contact_submissions');
  expect(insert?.[0]).not.toContain('DROP TABLE');
  expect(insert?.[1]).toEqual(['id-1','Ann','ann@example.com','Acme',contact.message]);
  expect(end).toHaveBeenCalledTimes(1);
 });
 it('stores a homepage application with its score and outcome',async()=>{
  attachDatabase();
  expect(await saveLeadToHostedDatabase({kind:'application',id:'id-2',fullName:'Bo',email:'bo@example.com',company:'Haul Co',application:{city:'Austin'},score:82,outcome:'qualified'})).toBe(true);
  expect(execute.mock.calls[1]?.[1]).toEqual(['id-2','Bo','bo@example.com','Haul Co','{"city":"Austin"}',82,'qualified']);
 });
 it('reports failure and still closes the connection when saving fails',async()=>{
  attachDatabase();
  execute.mockRejectedValueOnce(new Error('table locked'));
  expect(await saveLeadToHostedDatabase(contact)).toBe(false);
  expect(end).toHaveBeenCalledTimes(1);
 });
 it('keeps the connection encrypted when only the certificate check fails',async()=>{
  attachDatabase();
  createConnection.mockRejectedValueOnce(Object.assign(new Error('self-signed certificate in certificate chain'),{code:'HANDSHAKE_SSL_ERROR'}));
  expect(await saveLeadToHostedDatabase(contact)).toBe(true);
  expect(createConnection.mock.calls[1]?.[0].ssl).toEqual({rejectUnauthorized:false});
 });
});

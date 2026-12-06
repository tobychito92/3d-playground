import {config} from './config.mjs';

export async function connect() {
  // Fail closed until verified and configured, never accept a privileged API key.
  if (!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(config.url) ||
      !/^sb_publishable_[A-Za-z0-9_-]+$/.test(config.publishableKey)) return null;
  const {createClient}=await import('./vendor.mjs');
  return createClient(config.url, config.publishableKey, {
    auth:{persistSession:false,detectSessionInUrl:false,autoRefreshToken:false}
  });
}
export async function rpc(client, name, args) {
  const {data,error}=await client.rpc(name,args);
  if(error) throw error;
  return data;
}
export function el(tag, value) {
  const item=document.createElement(tag);
  if(value!==undefined) item.textContent=String(value);
  return item;
}
export function stamp(value) {
  const date=new Date(value);
  return Number.isNaN(date.valueOf()) ? '' : new Intl.DateTimeFormat('zh-HK',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Hong_Kong'}).format(date);
}

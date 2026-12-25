import {createHash} from "node:crypto";
import {isIP} from "node:net";
const buckets=new Map<string,{end:number,count:number}>();
// Per Node process. Enforce a shared limit at the reverse proxy for multiple workers.
export function limited(key:string,limit:number,ms=600000){
 const now=Date.now();
 const id=createHash("sha256").update(key).digest("hex");
 const old=buckets.get(id);
 if(old && old.end>now)return ++old.count>limit;
 if(buckets.size>=4096){
  for(const [k,b] of buckets)if(b.end<=now)buckets.delete(k);
  if(buckets.size>=4096)return true;
 }
 buckets.set(id,{end:now+ms,count:1});
 return false;
}
export function busy(request:Request){
 const header=process.env.TRUSTED_IP_HEADER;
 const address=header && request.headers.get(header)?.trim();
 return limited("all",120,60000) || Boolean(address && isIP(address) && limited("ip:"+address,15));
}
export async function alertOps(code:"mail_config"|"mail_failure"|"server_error"|"browser_error"){
 console.error("[oikko]",code);
 const url=process.env.OPS_WEBHOOK_URL;
 if(!url?.startsWith("https://") || limited("alert:"+code,1,300000))return;
 try{
  const r=await fetch(url,{method:"POST",redirect:"error",headers:{"Content-Type":"application/json"},
   body:JSON.stringify({text:"OIKKO / "+code+" / "+new Date().toISOString()}),signal:AbortSignal.timeout(3000)});
  if(!r.ok)console.error("[oikko] alert rejected",r.status);
 } catch {console.error("[oikko] alert unavailable");}
}

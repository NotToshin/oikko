import {setTimeout as wait} from "node:timers/promises";
const base=process.env.QA_URL || "https://bdoikko.com";
for(const [path,marker] of [["/","topic=membership"],["/contact",'id="inquiry"'],["/bn",'<html lang="bn"'],["/sitemap.xml","/bn/resources"]]){
 for(let attempt=0;attempt<3;attempt++){
  try{
   const res=await fetch(base+path,{signal:AbortSignal.timeout(10000),redirect:"error"});
   if(res.status!==200||!(await res.text()).includes(marker))throw Error("Unexpected response "+res.status);
   console.log(path,"OK");break;
  }catch{
   if(attempt===2){console.error(path,"unavailable or missing expected content");process.exitCode=1;}
   else await wait(5000);
  }
 }
}

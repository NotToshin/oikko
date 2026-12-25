import { ImageResponse } from "next/og";
import {pages} from "../../seo";
const cards = Object.entries(pages).map(([path,page])=>({
 slug:path.slice(1).replaceAll("/", "-") || "home", label:page.name, title:path==="/resources/biniyog" ? "Biniyog in Bangladesh" : page.title.replace(" | OIKKO","")
}));
export function generateStaticParams(){return cards.map(({slug})=>({slug}));}
export async function GET(_:Request,{params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const card=cards.find(item=>item.slug===slug);
 if(!card)return new Response(null,{status:404});
 return new ImageResponse(
  <div style={{display:"flex",flexDirection:"column",justifyContent:"space-between",width:"100%",height:"100%",padding:74,color:"white",backgroundColor:"#042d23",borderLeft:"22px solid #bad435"}}>
   <div style={{display:"flex",justifyContent:"space-between",fontSize:36,color:"#bad435"}}><span>OIKKO</span><span>{card.label}</span></div>
   <div style={{fontSize:72,lineHeight:1.1}}>{card.title}</div>
   <div style={{fontSize:30}}>bdoikko.com</div>
  </div>,{width:1200,height:630});
}

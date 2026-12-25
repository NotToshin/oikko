import {alertOps,limited} from "../../ops";
export async function POST(req:Request){
 if(req.headers.get("sec-fetch-site")!=="same-origin")return new Response(null,{status:403});
 if(!limited("browser",1,60000)) await alertOps("browser_error");
 return new Response(null,{status:204});
}

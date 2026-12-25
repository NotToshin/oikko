import {alertOps,busy,limited} from "../../ops";
import nodemailer from "nodemailer";
import { phonePattern, types, email as publicEmail } from "../../site";
export async function POST(request: Request) {
  const error = (status: number) => new Response(null, { status });
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return error(415);
  if (Number(request.headers.get("content-length")) > 20000) return error(413);
  const retry=()=>new Response(null,{status:429,headers:{"Retry-After":"600"}});
  if(request.headers.get("sec-fetch-site")==="cross-site")return error(403);
  if(busy(request))return retry();
  const reader=request.body?.getReader();
  if(!reader)return error(400);
  const bytes=new Uint8Array(20000);
  let size=0;
  let data;
  try {
    while(true){
      const {value,done}=await reader.read();
      if(done)break;
      if(size+value.length>bytes.length){await reader.cancel();return error(413);}
      bytes.set(value,size);
      size+=value.length;
    }
    data=JSON.parse(new TextDecoder().decode(bytes.subarray(0,size)));
  }catch{return error(400);}
  if(data?.website)return error(400);
  const limits = {
    name: 100,
    email: 254,
    phone: 21,
    type: 40,
    subject: 150,
    message: 3000,
  };
  for (const [key, max] of Object.entries(limits)) {
    const value = data?.[key];
    if (
      typeof value !== "string" ||
      !value.trim() ||
      value.length > max ||
      (key !== "message" && /[\r\n]/.test(value))
    )
      return error(400);
  }
  const { name, email, phone, type, subject, message } = data;
  if (
    !types.includes(type) ||
    !new RegExp("^" + phonePattern + "$").test(phone) ||
    !/^[-a-z0-9._+%]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)
  )
    return error(400);
  if(limited("email:"+email.toLowerCase(),5)||limited("phone:"+phone.replace(/[^0-9]/g,""),5))return retry();
  if(limited("send",60))return retry();
  const {
    SMTP_HOST: host,
    SMTP_PORT,
    SMTP_USER: user,
    SMTP_PASSWORD: pass,
    SMTP_FROM: from,
    INQUIRY_TO: to = publicEmail,
  } = process.env;
  const port = Number(SMTP_PORT);
  if (!host || !port || !user || !pass || !from || !to) {await alertOps("mail_config");return error(503);}
  try {
    const smtp = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      requireTLS: true,
      auth: { user, pass },
      connectionTimeout: 10000,
      socketTimeout: 15000,
    });
    const result = await smtp.sendMail({
      from: { name: `${name.trim()} via OIKKO`, address: from },
      to,
      replyTo: email,
      subject: "OIKKO " + type + " — " + subject,
      text: [
        `Name: ${name.trim()}`,
        `Email: ${email}`,
        `Phone Num: ${phone.trim()}`,
        `Inquiry Type: ${type}`,
        `Subject: ${subject.trim()}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });
    if(result.accepted.length)return new Response(null,{status:204});
    await alertOps("mail_failure");
    return error(502);
  } catch {
    await alertOps("mail_failure");
    return error(502);
  }
}

import nodemailer from "nodemailer";
import { phonePattern, types, email as publicEmail } from "../../site";
export async function POST(request: Request) {
  const error = (status: number) => new Response(null, { status });
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return error(415);
  if (Number(request.headers.get("content-length")) > 20000) return error(413);
  const data = await request.json().catch(() => null);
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
  const {
    SMTP_HOST: host,
    SMTP_PORT,
    SMTP_USER: user,
    SMTP_PASSWORD: pass,
    SMTP_FROM: from,
    INQUIRY_TO: to = publicEmail,
  } = process.env;
  const port = Number(SMTP_PORT);
  if (!host || !port || !user || !pass || !from || !to) return error(503);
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
    return result.accepted.length
      ? new Response(null, { status: 204 })
      : error(502);
  } catch {
    return error(502);
  }
}

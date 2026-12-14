import { LegalPage } from "../legal";
import { meta } from "../seo";

const path = "/privacy-policy";
export const metadata = meta(path);

const sections = [
  [
    "Information you send",
    "The inquiry form asks for your name, email address, mobile number, inquiry type, subject and message. If you select a vacancy, the job title may appear in the subject. Only include information needed to answer your question.",
  ],
  [
    "How we handle inquiries",
    "The form sends your details to OIKKO by email. Your name appears in the sender label and your email address is used for replies. Our team uses these details to respond, follow up by phone or email and direct your inquiry to the relevant team.",
  ],
  [
    "Storage in your browser",
    "Local storage remembers your choice of Bangla or English between visits. Session storage helps the introductory animation play only once per tab session. Clearing site data in your browser resets these preferences.",
  ],
  [
    "Google Tag Manager",
    "We use Google Tag Manager to load tags on this site. Your browser contacts Google when the container loads. Depending on their settings, tags may use cookies and collect information about page visits and interactions.",
  ],
  [
    "Hosting and email providers",
    "Our hosting provider may process technical details such as your IP address, browser and requested pages to deliver and secure the site. Email providers process message contents and contact details to deliver and store correspondence.",
  ],
  [
    "Retention and sensitive information",
    "Messages may remain in email records after a reply. Contact us to ask about retention or deletion of a specific inquiry. Never send passwords, verification codes, PINs, full bank details or identity documents through the public inquiry form.",
  ],
  [
    "Member portal and external sites",
    "The membership link opens members.bdoikko.com. Review the privacy notices and terms there before submitting registration, verification or payment information. Other linked services may handle your data differently.",
  ],
  [
    "Questions and privacy requests",
    "To ask about, correct or request deletion of your personal information, email us from the address you used and include the date or subject of your inquiry. We may need to confirm your identity. Applicable legal obligations may limit deletion.",
  ],
] as const;

export default function PrivacyPolicy() {
  return (
    <LegalPage
      path={path}
      summary="This policy explains how OIKKO handles personal information when you visit bdoikko.com or contact us through the website."
      sections={sections}
    />
  );
}

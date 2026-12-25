export const domain = "https://bdoikko.com";
export const businessProfile = "https://share.google/KDciAlE6158VVwa33";
export const membership = "/contact?topic=membership#inquiry";
export const links = [
  ["About Us", "/about"],
  ["Investments", "/investments"],
  ["How It Works", "/how-it-works"],
  ["Resources", "/resources"],
  ["Contact Us", "/contact"],
  ["Career", "/career"],
];
export const streetAddress = "Khan Plaza, 8th Floor, Plot No. 6, Road No. 1, Mirpur 10";
export const address = streetAddress + ", Dhaka-1216, Bangladesh.";
export const email = "info@bdoikko.com";
export const phone = "+880 1332-541019";
export const internationalPhone = phone.replace(/[ -]/g, "");
export const phoneHref = "tel:" + internationalPhone;
// Match 7–15 digits with optional spaces and a single leading plus.
export const phonePattern = String.raw`[+]?(?: *[0-9]){7,15} *`;
export const types = ["Membership", "Investment", "Career", "General inquiry"];

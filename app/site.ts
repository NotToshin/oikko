export const domain = "https://bdoikko.com";
export const membership = "https://members.bdoikko.com";
export const links = [
  ["About Us", "/about"],
  ["Investments", "/investments"],
  ["How It Works", "/how-it-works"],
  ["Resources", "/resources"],
  ["Contact Us", "/contact"],
  ["Career", "/career"],
];
export function meta(path: string, title: string, description: string) {
  title += " | OIKKO";
  return {
    title,
    description,
    alternates: { canonical: domain + path },
    openGraph: {
      title,
      description,
      url: domain + path,
      images: [domain + "/art/dashboard.webp"],
    },
  };
}
export const address =
  "Khan Plaza, 8th Floor, Plot No. 6, Road No. 1, Mirpur 10, Dhaka-1216, Bangladesh.";
export const email = "oikko.bd@gmail.com";
export const phone = "+880 1732-253471";
export const types = ["Membership", "Investment", "Career", "General inquiry"];

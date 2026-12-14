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
  const image = domain + "/art/oikko-social.jpg";
  return {
    title,
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    description,
    alternates: { canonical: domain + path },
    openGraph: {
      title,
      description,
      url: domain + path,
      type: "website",
      locale: "en_BD",
      siteName: "OIKKO",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: "OIKKO collective savings in Bangladesh",
        },
      ],
    },
  };
}
export const address =
  "Khan Plaza, 8th Floor, Plot No. 6, Road No. 1, Mirpur 10, Dhaka-1216, Bangladesh.";
export const email = "info@bdoikko.com";
export const phone = "+880 1332-541019";
export const internationalPhone = phone.replace(/[ -]/g, "");
export const phoneHref = "tel:" + internationalPhone;
export const types = ["Membership", "Investment", "Career", "General inquiry"];

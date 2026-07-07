export const sitePublicUrl =
  typeof process.env.NEXT_PUBLIC_SITE_URL === "string" && process.env.NEXT_PUBLIC_SITE_URL.length > 0
    ? process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")
    : "https://nasafrique.com";

export const site = {
  name: "NAS AFRIQUE LTD",
  activity: "Exploration minière & développement d'actifs",
  zones: ["Burkina Faso", "International"],
  email: "contact@nasafrique.com",
  phone: "+226 00 00 00 00",
  address: "Ouagadougou, Burkina Faso",
  whatsappDigits: "22600000000",
} as const;

export function whatsappHref(): string {
  return `https://wa.me/${site.whatsappDigits}`;
}

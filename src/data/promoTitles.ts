// Sitewide promotional SEO title suffix for service and location pages.
export const promoTitle = (title: string) => title + " | 5 Page Websites $150";

const fullOffer = " Get a professional 5-page website for $150 + $25/mo hosting. Request your free quote. Call 830-290-5856.";
const shortOffer = " 5-page website $150 + $25/mo hosting. Free quote. Call 830-290-5856.";
export function promoDescription(lead: string) {
  const prefix = lead.replace(/\.$/, "") + ".";
  const full = prefix + fullOffer;
  return full.length <= 160 ? full : prefix + shortOffer;
}
export const locationDescription = (location: string) => promoDescription("Cheap & affordable web design in " + location);
export const serviceDescription = (keyword: string) => keyword + ". New 5-page informational site $150 + $25/mo hosting. Free quote. Call 830-290-5856.";
export const industryDescription = (industry: string) => promoDescription("Cheap & affordable web design for " + industry.toLowerCase());
export const nationwideDescription = locationDescription("the United States");
export const serviceListDescription = promoDescription("Cheap & affordable website design services nationwide");
export const serviceAreasDescription = promoDescription("Affordable web design service areas across all 50 states");
export const texasCitiesDescription = promoDescription("Cheap & affordable web design across Texas cities");

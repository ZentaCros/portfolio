import { CUSTOM_CODE, discountLabel, formatUsd, salePrice, tierCode, type Gig } from "@/data/services";

const mailto = (email: string, subject: string, body: string) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/** An email that already names the package code, tier and price, so the client only adds their details. */
export function packageMailto(email: string, gig: Gig, tierIndex: number): string {
  const tier = gig.tiers[tierIndex];
  const code = tierCode(gig, tierIndex);
  const body = [
    "Hi Hamza,",
    "",
    `I'd like package ${code}: ${gig.title}, ${tier.name}, ${formatUsd(salePrice(tier.price))} (${discountLabel} ${formatUsd(tier.price)}).`,
    "",
    "About the job:",
    "",
    "Deadline:",
    "Links or files:",
  ].join("\n");
  return mailto(email, `${code}: ${gig.title} (${tier.name})`, body);
}

/** An email for work that is not one of the packages. */
export function customMailto(email: string): string {
  const body = [
    "Hi Hamza,",
    "",
    "I need something that isn't one of your packages.",
    "",
    "What I need:",
    "",
    "Closest package code (if any):",
    "Budget (optional):",
    "Deadline:",
  ].join("\n");
  return mailto(email, `${CUSTOM_CODE}: custom request`, body);
}

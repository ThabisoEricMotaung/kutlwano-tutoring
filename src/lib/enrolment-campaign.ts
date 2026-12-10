import { SA_TUITION_PRICING } from "@/lib/tuition-pricing";

export const ENROLMENT_CAMPAIGN = {
  enabled: true,
  year: 2027,
  closingDate: "2026-12-31",
  closingDateLabel: "31 December 2026",
  timezone: "Africa/Johannesburg",
  ctaHref: "/contact#book",
  pricing: SA_TUITION_PRICING,
} as const;

export function dateInEnrolmentCampaignTimezone(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: ENROLMENT_CAMPAIGN.timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? "";

  return `${part("year")}-${part("month")}-${part("day")}`;
}

export function isEnrolmentCampaignActive(now = new Date()) {
  return (
    ENROLMENT_CAMPAIGN.enabled &&
    dateInEnrolmentCampaignTimezone(now) <= ENROLMENT_CAMPAIGN.closingDate
  );
}

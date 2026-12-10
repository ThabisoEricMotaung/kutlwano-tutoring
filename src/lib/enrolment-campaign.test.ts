import { describe, expect, it } from "vitest";
import {
  ENROLMENT_CAMPAIGN,
  dateInEnrolmentCampaignTimezone,
  isEnrolmentCampaignActive,
} from "./enrolment-campaign";
import { SA_TUITION_PRICING } from "./tuition-pricing";

describe("January 2027 enrolment campaign", () => {
  it("reuses the South African tuition pricing configuration", () => {
    expect(ENROLMENT_CAMPAIGN.pricing).toBe(SA_TUITION_PRICING);
  });

  it("uses the South African calendar date", () => {
    expect(
      dateInEnrolmentCampaignTimezone(new Date("2026-12-31T22:30:00Z")),
    ).toBe("2027-01-01");
  });

  it("remains active through 31 December in South Africa", () => {
    expect(isEnrolmentCampaignActive(new Date("2026-12-31T21:59:59Z"))).toBe(
      true,
    );
  });

  it("retires at midnight on 1 January in South Africa", () => {
    expect(isEnrolmentCampaignActive(new Date("2026-12-31T22:00:00Z"))).toBe(
      false,
    );
  });
});
